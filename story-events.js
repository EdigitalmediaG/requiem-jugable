/* RÉQUIEM — Registro de eventos reales de historia (compartido navegador/Node).
 * Fuente de verdad del "Mi viaje": eventos append-only generados por el
 * reproductor real (decisiones, consecuencias, final, replay) o importados
 * idempotentemente desde el guardado real del reproductor
 * (localStorage "el-ultimo-viaje:save:v1"). Nunca datos de demostración. */
(function (global) {
  "use strict";
  var EVENTS_KEY = "requiem:journey-events:v1";
  var TYPES = ["run_started", "decision_made", "consequence_seen",
    "evidence_unlocked", "ending_reached", "replay_started"];

  function uuid() {
    if (global.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "ev-" + Date.now().toString(36) + "-" +
      Math.random().toString(36).slice(2, 12);
  }

  /* Idempotency key determinista: el mismo hecho real, reimportado o
   * resincronizado, produce la misma clave y no se duplica. */
  function idempotencyKey(ev) {
    if (ev.type === "decision_made")
      return ["decision", ev.run_id, ev.decision_id, ev.option_id].join(":");
    if (ev.type === "consequence_seen")
      return ["consequence", ev.run_id, ev.decision_id, ev.option_id].join(":");
    if (ev.type === "ending_reached")
      return ["ending", ev.run_id, ev.ending_id].join(":");
    if (ev.type === "evidence_unlocked")
      return ["evidence", ev.evidence_id].join(":");
    return ev.type + ":" + ev.run_id + ":" + (ev.at || "");
  }

  function makeEvent(type, fields, story) {
    if (TYPES.indexOf(type) === -1) throw new Error("Tipo de evento inválido: " + type);
    var ev = Object.assign({}, fields || {});
    ev.event_id = ev.event_id || uuid();
    ev.type = type;
    ev.at = ev.at || new Date().toISOString();
    ev.chapter_id = story ? story.chapter_id : (ev.chapter_id || null);
    ev.content_version = story ? story.story_version : (ev.content_version || null);
    ev.idempotency_key = ev.idempotency_key || idempotencyKey(ev);
    return ev;
  }

  function loadEvents(storage) {
    try {
      var raw = storage.getItem(EVENTS_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) { return []; }
  }
  function saveEvents(storage, list) {
    storage.setItem(EVENTS_KEY, JSON.stringify(list));
  }
  /* Añade si la clave de idempotencia no existe. Devuelve true si añadió. */
  function appendEvent(storage, ev) {
    var list = loadEvents(storage);
    if (list.some(function (e) { return e.idempotency_key === ev.idempotency_key; }))
      return false;
    list.push(ev); saveEvents(storage, list); return true;
  }

  /* Importa el guardado REAL del reproductor: choices[] con chosen_at y
   * ending_id. run_id determinista por contenido: reimportar no duplica.
   * Devuelve {added, total} o null si no hay guardado válido. */
  function importFromPlayerSave(storage, story, saveKey) {
    var raw;
    try { raw = storage.getItem(saveKey || "el-ultimo-viaje:save:v1"); }
    catch (e) { return null; }
    if (!raw) return null;
    var save;
    try { save = JSON.parse(raw); } catch (e) { return null; }
    if (!save || !Array.isArray(save.choices)) return null;
    var fingerprint = save.choices.map(function (c) {
      return c.decision_id + ":" + c.option_id;
    }).join("|") + "#" + (save.ending_id || "");
    var runId = "save-" + fingerprint.split("").reduce(function (h, ch) {
      return ((h * 31) + ch.charCodeAt(0)) >>> 0;
    }, 7).toString(36);
    var added = 0;
    save.choices.forEach(function (c) {
      var d = story.decisions.filter(function (x) { return x.id === c.decision_id; })[0];
      if (!d || !d.options.some(function (o) { return o.id === c.option_id; })) return;
      if (appendEvent(storage, makeEvent("decision_made", {
        run_id: runId, decision_id: c.decision_id, option_id: c.option_id,
        unit_id: c.unit_id || d.unit_id, at: c.chosen_at || save.saved_at,
        source: "player_save"
      }, story))) added++;
      if (appendEvent(storage, makeEvent("consequence_seen", {
        run_id: runId, decision_id: c.decision_id, option_id: c.option_id,
        consequence_src: "media/" + c.decision_id + "_" + c.option_id + ".mp4",
        at: c.chosen_at || save.saved_at, source: "player_save"
      }, story))) added++;
    });
    if (save.ending_id && story.endings.some(function (e) { return e.id === save.ending_id; })) {
      if (appendEvent(storage, makeEvent("ending_reached", {
        run_id: runId, ending_id: save.ending_id,
        at: save.saved_at, source: "player_save"
      }, story))) added++;
    }
    return { added: added, run_id: runId, choices: save.choices.length };
  }

  /* Resumen derivado SOLO de eventos reales. La partida "actual" es la del
   * run con actividad más reciente; replay = runs con final alcanzado. */
  function summarize(events, story) {
    var runs = {};
    events.forEach(function (ev) {
      if (!ev.run_id) return;
      runs[ev.run_id] = runs[ev.run_id] || { run_id: ev.run_id, decisions: [], ending_id: null, last_at: "" };
      if (ev.type === "decision_made") runs[ev.run_id].decisions.push(ev);
      if (ev.type === "ending_reached") runs[ev.run_id].ending_id = ev.ending_id;
      if (ev.at > runs[ev.run_id].last_at) runs[ev.run_id].last_at = ev.at;
    });
    var runList = Object.values(runs).sort(function (a, b) {
      return a.last_at < b.last_at ? 1 : -1;
    });
    var current = runList[0] || null;
    var decisions = current ? current.decisions.slice().sort(function (a, b) {
      return a.decision_id < b.decision_id ? -1 : 1;
    }) : [];
    var ending = current && current.ending_id
      ? story.endings.filter(function (e) { return e.id === current.ending_id; })[0] : null;
    return {
      has_journey: decisions.length > 0,
      decisions: decisions.map(function (ev) {
        var d = story.decisions.filter(function (x) { return x.id === ev.decision_id; })[0];
        var o = d && d.options.filter(function (x) { return x.id === ev.option_id; })[0];
        return { decision_id: ev.decision_id, option_id: ev.option_id,
          prompt: d ? d.prompt : ev.decision_id, label: o ? o.label : ev.option_id,
          at: ev.at };
      }),
      decisions_count: decisions.length,
      consequences_count: events.filter(function (e) {
        return e.type === "consequence_seen" && current && e.run_id === current.run_id;
      }).length,
      ending: ending ? { id: ending.id, title: ending.title } : null,
      evidence_ids: events.filter(function (e) { return e.type === "evidence_unlocked"; })
        .map(function (e) { return e.evidence_id; }),
      completed_runs: runList.filter(function (r) { return r.ending_id; }).length,
      total_runs: runList.length
    };
  }

  var api = { EVENTS_KEY: EVENTS_KEY, TYPES: TYPES, makeEvent: makeEvent,
    idempotencyKey: idempotencyKey, loadEvents: loadEvents,
    appendEvent: appendEvent, importFromPlayerSave: importFromPlayerSave,
    summarize: summarize, uuid: uuid };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.RequiemStoryEvents = api;
})(typeof window !== "undefined" ? window : globalThis);
