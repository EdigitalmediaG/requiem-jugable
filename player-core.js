/* RÉQUIEM — núcleo puro del reproductor cinematográfico interactivo.
 * Sin DOM: programación de decisiones, pausa precisa, teclado y config.
 * Navegador: window.RequiemPlayerCore · Node: require(). */
(function (global) {
  "use strict";
  var DECISION_TIMES_S = [15, 30, 45];
  var PAUSE_EPSILON_S = 0.02; /* abrir decisión al alcanzar at_s (fotograma) */

  function decisionSchedule(story) {
    return story.decisions.map(function (d) {
      return { decision_id: d.id, unit_id: d.unit_id, scene_id: d.scene_id,
        at_s: d.at_s, pause_at_s: d.at_s,
        options: d.options.map(function (o) {
          return { option_id: o.id, consequence_src: o.consequence_src,
            consequence_duration_s: o.consequence_duration_s };
        }) };
    });
  }
  /* Próxima decisión no tomada de la unidad (orden canónico D01..D24). */
  function nextDecision(story, unit, decidedIds) {
    for (var i = 0; i < unit.decisions.length; i++) {
      if (decidedIds.indexOf(unit.decisions[i]) === -1)
        return story.decisions.filter(function (d) {
          return d.id === unit.decisions[i]; })[0] || null;
    }
    return null;
  }
  function shouldOpenDecision(decision, currentTimeS, phase) {
    return phase === "unit" && !!decision &&
      typeof currentTimeS === "number" &&
      currentTimeS >= decision.at_s - PAUSE_EPSILON_S;
  }
  /* Teclas 1/2/3 → índice de opción; flechas → mover foco; resto null. */
  function keyAction(key, optionCount, focusedIndex) {
    if (["1", "2", "3"].indexOf(key) !== -1) {
      var idx = Number(key) - 1;
      return idx < optionCount ? { type: "choose", index: idx } : null;
    }
    if (key === "ArrowDown" || key === "ArrowRight")
      return { type: "focus", index: Math.min(optionCount - 1, (focusedIndex || 0) + 1) };
    if (key === "ArrowUp" || key === "ArrowLeft")
      return { type: "focus", index: Math.max(0, (focusedIndex || 0) - 1) };
    if (key === "Home") return { type: "focus", index: 0 };
    if (key === "End") return { type: "focus", index: optionCount - 1 };
    return null;
  }
  /* Tras la consecuencia se reanuda la unidad justo en at_s: la historia
   * continúa desde la posición narrativa correcta, sin repetir decisión. */
  function resumeTimeAfterConsequence(decision) { return decision.at_s; }
  function validateDecisionConfig(story) {
    var errors = [], schedule = decisionSchedule(story);
    if (schedule.length !== 24) errors.push("deben ser 24 decisiones");
    var consequences = 0;
    schedule.forEach(function (s, i) {
      var expectedAt = DECISION_TIMES_S[i % 3];
      if (s.at_s !== expectedAt)
        errors.push(s.decision_id + ": at_s=" + s.at_s + " esperado " + expectedAt);
      if (s.options.length < 2 || s.options.length > 3)
        errors.push(s.decision_id + ": opciones fuera de 2..3");
      s.options.forEach(function (o) {
        consequences++;
        if (o.consequence_src !== "media/" + s.decision_id + "_" + o.option_id + ".mp4")
          errors.push(s.decision_id + "_" + o.option_id + ": consequence_src inválido");
        if (o.consequence_duration_s !== 8)
          errors.push(s.decision_id + "_" + o.option_id + ": consecuencia ≠ 8s");
      });
    });
    if (consequences !== 56) errors.push("deben ser 56 consecuencias, hay " + consequences);
    return { ok: errors.length === 0, errors: errors,
      decisions: schedule.length, consequences: consequences };
  }
  var api = { DECISION_TIMES_S: DECISION_TIMES_S, PAUSE_EPSILON_S: PAUSE_EPSILON_S,
    decisionSchedule: decisionSchedule, nextDecision: nextDecision,
    shouldOpenDecision: shouldOpenDecision, keyAction: keyAction,
    resumeTimeAfterConsequence: resumeTimeAfterConsequence,
    validateDecisionConfig: validateDecisionConfig };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.RequiemPlayerCore = api;
})(typeof window !== "undefined" ? window : globalThis);
