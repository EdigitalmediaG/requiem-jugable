/* Puente reproductor real → Red Social.
 * Se incluye en el reproductor DESPUÉS de story-events.js. Emite eventos
 * append-only (run_id por partida) en cada decisión, consecuencia, final y
 * replay, y los sincroniza con la cuenta si hay sesión. No altera historia,
 * decisiones, finales ni identidad V4. */
(function () {
  "use strict";
  var SE = window.RequiemStoryEvents;
  var STORY = window.STORY_DATA;
  if (!SE || !STORY) return;
  var RUN_KEY = "requiem:current-run:v1";
  function runId() {
    var id = null;
    try { id = localStorage.getItem(RUN_KEY); } catch (e) {}
    if (!id) { id = "run-" + SE.uuid(); try { localStorage.setItem(RUN_KEY, id); } catch (e) {} }
    return id;
  }
  function newRun(replay) {
    var id = "run-" + SE.uuid();
    try { localStorage.setItem(RUN_KEY, id); } catch (e) {}
    SE.appendEvent(localStorage, SE.makeEvent(replay ? "replay_started" : "run_started",
      { run_id: id, source: "player" }, STORY));
    return id;
  }
  function emit(type, fields) {
    var ev = SE.makeEvent(type, Object.assign({ run_id: runId(), source: "player" }, fields), STORY);
    SE.appendEvent(localStorage, ev);
    sync();
    return ev;
  }
  var syncing = false;
  function sync() {
    if (syncing || typeof fetch !== "function") return;
    syncing = true;
    fetch("/v1/me/journey/events", { method: "POST", credentials: "same-origin",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ events: SE.loadEvents(localStorage) }) })
      .catch(function () { /* sin sesión/servidor: queda local, se resincroniza */ })
      .then(function () { syncing = false; });
  }
  window.RequiemBridge = {
    onRunStarted: function (replay) { newRun(!!replay); },
    onDecision: function (decision, option) {
      emit("decision_made", { decision_id: decision.id, option_id: option.id,
        unit_id: decision.unit_id });
      emit("consequence_seen", { decision_id: decision.id, option_id: option.id,
        consequence_src: option.consequence_src });
    },
    onEnding: function (ending) { emit("ending_reached", { ending_id: ending.id }); },
    sync: sync
  };
})();
