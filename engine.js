/*
 * EL ÚLTIMO VIAJE — motor de historia (lógica pura, sin DOM).
 * Funciona en el navegador (window.ElUltimoViajeEngine) y en Node (require).
 *
 * Semántica de efectos (del story graph del paquete):
 *  - trust_rafa / trust_ines / receiver_alert: DELTA numérico, luego clamp
 *    (trust -2..2, receiver_alert 0..3).
 *  - resto de variables (boolean / string): se asignan tal cual.
 */
(function (global) {
  "use strict";

  var NUMERIC_KEYS = ["trust_rafa", "trust_ines", "receiver_alert"];
  var STATE_KEYS = [
    "trust_rafa", "trust_ines", "has_key", "has_usb", "evidence_sent",
    "receiver_alert", "money_status", "route_destination", "nicolas_exposed"
  ];
  var MONEY_VALUES = ["intact", "reduced", "surrendered", "destroyed"];
  var ROUTE_VALUES = ["undecided", "bridge", "terminal", "industrial"];

  function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function createInitialState(story) {
    return clampState(story, clone(story.state_defaults));
  }

  function clampState(story, state) {
    var out = clone(state);
    var clamps = (story && story.state_clamps) || {
      trust_rafa: [-2, 2], trust_ines: [-2, 2], receiver_alert: [0, 3]
    };
    NUMERIC_KEYS.forEach(function (k) {
      var range = clamps[k];
      if (range && typeof out[k] === "number") out[k] = clamp(out[k], range[0], range[1]);
    });
    return out;
  }

  function applyEffects(story, state, effects) {
    var out = clone(state);
    Object.keys(effects || {}).forEach(function (k) {
      if (STATE_KEYS.indexOf(k) === -1) throw new Error("Efecto desconocido: " + k);
      if (NUMERIC_KEYS.indexOf(k) !== -1) {
        if (typeof effects[k] !== "number") throw new Error("Efecto numérico inválido: " + k);
        out[k] = (typeof out[k] === "number" ? out[k] : 0) + effects[k];
      } else {
        out[k] = effects[k];
      }
    });
    return clampState(story, out);
  }

  function decisionById(story, id) {
    return story.decisions.filter(function (d) { return d.id === id; })[0] || null;
  }
  function unitById(story, id) {
    return story.units.filter(function (u) { return u.id === id; })[0] || null;
  }
  function endingById(story, id) {
    return story.endings.filter(function (e) { return e.id === id; })[0] || null;
  }

  /* Clip a reproducir al entrar a una unidad. V06 tiene variantes de
   * escenario según route_destination (fijado en D12): bridge usa el
   * V06.mp4 original, terminal/industrial sus variantes. Sin destino
   * decidido (o valor desconocido) se cae al src base de la unidad. */
  function unitSrc(story, unit, state) {
    var u = typeof unit === "string" ? unitById(story, unit) : unit;
    if (!u) throw new Error("unitSrc: unidad inexistente " + unit);
    var variants = u.src_variants || {};
    var route = state && state.route_destination;
    return variants[route] || u.src;
  }

  function ruleMatches(when, state) {
    return Object.keys(when || {}).every(function (k) {
      if (k === "default") return when[k] === true;
      return state[k] === when[k];
    });
  }

  /* ending_rules por prioridad:
   * 1) evidence_sent            -> LA PRUEBA  (END_B)
   * 2) money surrendered + !key -> EL TRATO   (END_A)
   * 3) default                  -> EL DESVÍO  (END_C) */
  function selectEnding(story, state) {
    var rules = clone(story.ending_rules).sort(function (a, b) { return a.priority - b.priority; });
    for (var i = 0; i < rules.length; i++) {
      if (ruleMatches(rules[i].when, state)) {
        var ending = endingById(story, rules[i].ending_id);
        if (!ending) throw new Error("ending_rule apunta a un final inexistente: " + rules[i].ending_id);
        return ending;
      }
    }
    throw new Error("Ninguna ending_rule coincide (falta la regla default)");
  }

  /* Simula una ruta completa: choices = ["D01:A", "D02:C", ...] en orden. */
  function simulate(story, choices) {
    var state = createInitialState(story);
    var log = [];
    if (!Array.isArray(choices) || choices.length !== story.decisions.length) {
      throw new Error("simulate espera exactamente " + story.decisions.length + " elecciones");
    }
    story.decisions.forEach(function (decision, i) {
      var parts = String(choices[i]).split(":");
      if (parts[0] !== decision.id) {
        throw new Error("Elección " + i + " fuera de orden: esperaba " + decision.id + ", llegó " + choices[i]);
      }
      var option = decision.options.filter(function (o) { return o.id === parts[1]; })[0];
      if (!option) throw new Error("Opción inexistente: " + choices[i]);
      state = applyEffects(story, state, option.effects);
      log.push({ decision_id: decision.id, option_id: option.id, label: option.label, state_after: clone(state) });
    });
    return { state: state, ending: selectEnding(story, state), log: log };
  }

  /* BFS con deduplicación de estados: devuelve, por final alcanzable,
   * una ruta de ejemplo completa que lo alcanza. Prueba que no hay
   * finales inalcanzables sin enumerar los ~430M de combinaciones. */
  function reachableEndings(story) {
    var frontier = [{ state: createInitialState(story), path: [] }];
    story.decisions.forEach(function (decision) {
      var seen = {};
      var next = [];
      frontier.forEach(function (node) {
        decision.options.forEach(function (option) {
          var state = applyEffects(story, node.state, option.effects);
          var key = JSON.stringify(state);
          if (!seen[key]) {
            seen[key] = true;
            next.push({ state: state, path: node.path.concat(decision.id + ":" + option.id) });
          }
        });
      });
      frontier = next;
    });
    var byEnding = {};
    frontier.forEach(function (node) {
      var ending = selectEnding(story, node.state);
      if (!byEnding[ending.id]) byEnding[ending.id] = { ending: ending, example_path: node.path, final_state: node.state };
    });
    return byEnding;
  }

  function validateStory(story) {
    var errors = [];
    function err(m) { errors.push(m); }
    if (!story || typeof story !== "object") return { ok: false, errors: ["story no es un objeto"] };

    // Unidades
    if (!Array.isArray(story.units) || story.units.length !== 8) err("Debe haber exactamente 8 unidades V01..V08");
    var unitIds = {}, decisionRefs = [];
    (story.units || []).forEach(function (u, i) {
      var expectedId = "V0" + (i + 1);
      if (u.id !== expectedId) err("Unidad " + i + ": id esperado " + expectedId + ", llegó " + u.id);
      if (unitIds[u.id]) err("Unidad duplicada: " + u.id);
      unitIds[u.id] = true;
      if (u.src !== "media/" + u.id + ".mp4") err(u.id + ": src debe ser media/" + u.id + ".mp4, es " + u.src);
      // Variantes de escenario por route_destination: solo V06 (destino
      // fijado en D12), con bridge = src base y terminal/industrial.
      if (u.id === "V06") {
        var expectedVariants = {
          bridge: "media/V06.mp4",
          terminal: "media/V06_TERMINAL.mp4",
          industrial: "media/V06_INDUSTRIAL.mp4"
        };
        if (JSON.stringify(u.src_variants) !== JSON.stringify(expectedVariants))
          err("V06: src_variants debe ser " + JSON.stringify(expectedVariants) +
              ", es " + JSON.stringify(u.src_variants));
      } else if (u.src_variants) {
        err(u.id + ": src_variants solo está definido para V06");
      }
      if (u.duration_s !== 60) err(u.id + ": duration_s debe ser 60");
      if (JSON.stringify(u.decision_times_s) !== JSON.stringify([15, 30, 45]))
        err(u.id + ": decision_times_s debe ser [15,30,45]");
      if (!Array.isArray(u.decisions) || u.decisions.length !== 3)
        err(u.id + ": debe contener exactamente 3 decisiones");
      (u.decisions || []).forEach(function (id) { decisionRefs.push(id); });
      var expectedNext = i < 7 ? "V0" + (i + 2) : null;
      if (u.next !== expectedNext) err(u.id + ": next esperado " + expectedNext + " (dead end o salto inválido), es " + u.next);
      validateCues(u.subtitles, u.duration_s, u.id, err);
    });

    // Decisiones y consecuencias
    if (!Array.isArray(story.decisions) || story.decisions.length !== 24)
      err("Debe haber exactamente 24 decisiones D01..D24");
    var seenDecisions = {}, consequenceSrcs = {}, optionCount = 0;
    (story.decisions || []).forEach(function (d, i) {
      var expectedId = "D" + String(i + 1).padStart(2, "0");
      if (d.id !== expectedId) err("Decisión " + i + ": id esperado " + expectedId + ", llegó " + d.id);
      if (seenDecisions[d.id]) err("Decisión duplicada: " + d.id);
      seenDecisions[d.id] = true;
      if (!d.prompt) err(d.id + ": falta prompt");
      var unit = unitById(story, d.unit_id);
      if (!unit) err(d.id + ": unit_id inexistente " + d.unit_id);
      else {
        var idx = unit.decisions.indexOf(d.id);
        if (idx === -1) err(d.id + ": no está listada en su unidad " + d.unit_id);
        else if (d.at_s !== unit.decision_times_s[idx])
          err(d.id + ": at_s debe ser " + unit.decision_times_s[idx] + " (posición en la unidad), es " + d.at_s);
        if (d.scene_id !== unit.scene_id) err(d.id + ": scene_id no coincide con su unidad");
      }
      if (!Array.isArray(d.options) || d.options.length < 2 || d.options.length > 3)
        err(d.id + ": debe tener 2 o 3 opciones");
      var seenOptions = {};
      (d.options || []).forEach(function (o) {
        optionCount++;
        if (seenOptions[o.id]) err(d.id + ": opción duplicada " + o.id);
        seenOptions[o.id] = true;
        if (!o.label) err(d.id + "_" + o.id + ": falta label");
        var expectedSrc = "media/" + d.id + "_" + o.id + ".mp4";
        if (o.consequence_src !== expectedSrc)
          err(d.id + "_" + o.id + ": consequence_src debe ser " + expectedSrc + ", es " + o.consequence_src);
        if (consequenceSrcs[o.consequence_src]) err("Clip de consecuencia repetido: " + o.consequence_src);
        consequenceSrcs[o.consequence_src] = true;
        if (o.consequence_duration_s !== 8) err(d.id + "_" + o.id + ": consecuencia debe durar 8s");
        Object.keys(o.effects || {}).forEach(function (k) {
          if (STATE_KEYS.indexOf(k) === -1) err(d.id + "_" + o.id + ": efecto desconocido " + k);
          if (NUMERIC_KEYS.indexOf(k) !== -1 && typeof o.effects[k] !== "number")
            err(d.id + "_" + o.id + ": efecto " + k + " debe ser numérico (delta)");
          if (k === "money_status" && MONEY_VALUES.indexOf(o.effects[k]) === -1)
            err(d.id + "_" + o.id + ": money_status inválido " + o.effects[k]);
          if (k === "route_destination" && ROUTE_VALUES.indexOf(o.effects[k]) === -1)
            err(d.id + "_" + o.id + ": route_destination inválido " + o.effects[k]);
          if (["has_key", "has_usb", "evidence_sent", "nicolas_exposed"].indexOf(k) !== -1 &&
              typeof o.effects[k] !== "boolean")
            err(d.id + "_" + o.id + ": efecto " + k + " debe ser boolean");
        });
      });
    });
    if (decisionRefs.length !== 24) err("Las unidades deben referenciar 24 decisiones en total");
    decisionRefs.forEach(function (id) {
      if (!seenDecisions[id]) err("Unidad referencia decisión inexistente: " + id);
    });
    if (new Set(decisionRefs).size !== decisionRefs.length) err("Una decisión está referenciada por más de una unidad");

    // Estado inicial y clamps
    STATE_KEYS.forEach(function (k) {
      if (!(k in (story.state_defaults || {}))) err("state_defaults sin " + k);
    });
    var clamps = story.state_clamps || {};
    if (JSON.stringify(clamps.trust_rafa) !== "[-2,2]") err("clamp trust_rafa debe ser [-2,2]");
    if (JSON.stringify(clamps.trust_ines) !== "[-2,2]") err("clamp trust_ines debe ser [-2,2]");
    if (JSON.stringify(clamps.receiver_alert) !== "[0,3]") err("clamp receiver_alert debe ser [0,3]");

    // Finales y reglas
    if (!Array.isArray(story.endings) || story.endings.length !== 3) err("Debe haber exactamente 3 finales");
    var expectedEndings = { ENDING_EL_TRATO: "media/END_A.mp4", ENDING_LA_PRUEBA: "media/END_B.mp4", ENDING_EL_DESVIO: "media/END_C.mp4" };
    (story.endings || []).forEach(function (e) {
      if (expectedEndings[e.id] !== e.src) err(e.id + ": src esperado " + expectedEndings[e.id] + ", es " + e.src);
      if (e.duration_s !== 45) err(e.id + ": duration_s debe ser 45");
      if (!e.title || !e.summary) err(e.id + ": faltan title/summary");
      validateCues(e.subtitles, e.duration_s, e.id, err);
    });
    var priorities = (story.ending_rules || []).map(function (r) { return r.priority; });
    if (JSON.stringify(priorities.slice().sort()) !== "[1,2,3]") err("ending_rules: prioridades deben ser 1,2,3");
    (story.ending_rules || []).forEach(function (r) {
      if (!endingById(story, r.ending_id)) err("ending_rule apunta a final inexistente: " + r.ending_id);
    });
    var hasDefault = (story.ending_rules || []).some(function (r) { return r.when && r.when.default === true; });
    if (!hasDefault) err("ending_rules sin regla default (habría estados sin final = dead end)");

    return { ok: errors.length === 0, errors: errors, option_count: optionCount };
  }

  function validateCues(cues, duration, owner, err) {
    var prevEnd = 0;
    (cues || []).forEach(function (c) {
      if (!(c.start_s >= 0 && c.end_s > c.start_s && c.end_s <= duration))
        err(owner + ": cue de subtítulo fuera de rango " + JSON.stringify(c));
      if (c.start_s < prevEnd) err(owner + ": cues de subtítulo solapadas o desordenadas");
      if (!c.text) err(owner + ": cue sin texto");
      prevEnd = c.end_s;
    });
  }

  /* Validación de guardado (localStorage). Las elecciones deben ser un
   * prefijo exacto de D01..D24: sin duplicados ni saltos. */
  function validateSave(story, save) {
    var errors = [];
    if (!save || typeof save !== "object") return { ok: false, errors: ["save no es un objeto"] };
    if (save.save_version !== 1) errors.push("save_version no soportada: " + save.save_version);
    if (save.story_version !== story.story_version)
      errors.push("story_version distinta: guardado " + save.story_version + ", actual " + story.story_version);
    if (["unit", "decision", "consequence", "ending", "finished"].indexOf(save.phase) === -1)
      errors.push("phase inválida: " + save.phase);
    if (!(save.unit_index >= 0 && save.unit_index < story.units.length))
      errors.push("unit_index fuera de rango: " + save.unit_index);
    if (!save.state || typeof save.state !== "object") errors.push("save sin state");
    else STATE_KEYS.forEach(function (k) {
      if (!(k in save.state)) errors.push("state guardado sin " + k);
    });
    if (!Array.isArray(save.choices)) errors.push("save sin choices[]");
    else save.choices.forEach(function (c, i) {
      var expected = story.decisions[i];
      if (!expected || c.decision_id !== expected.id)
        errors.push("choices[" + i + "] debe ser " + (expected && expected.id) + ", es " + c.decision_id + " (duplicada o fuera de orden)");
      else if (!expected.options.some(function (o) { return o.id === c.option_id; }))
        errors.push("choices[" + i + "] opción inexistente " + c.option_id);
    });
    if (save.phase === "decision" && !decisionById(story, save.pending_decision_id))
      errors.push("phase=decision sin pending_decision_id válido");
    if ((save.phase === "ending" || save.phase === "finished") && !endingById(story, save.ending_id))
      errors.push("phase=" + save.phase + " sin ending_id válido");
    return { ok: errors.length === 0, errors: errors };
  }

  var api = {
    NUMERIC_KEYS: NUMERIC_KEYS, STATE_KEYS: STATE_KEYS,
    clamp: clamp, clone: clone,
    createInitialState: createInitialState, clampState: clampState,
    applyEffects: applyEffects, selectEnding: selectEnding,
    simulate: simulate, reachableEndings: reachableEndings,
    validateStory: validateStory, validateSave: validateSave,
    decisionById: decisionById, unitById: unitById, endingById: endingById,
    unitSrc: unitSrc
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ElUltimoViajeEngine = api;
})(typeof window !== "undefined" ? window : globalThis);
