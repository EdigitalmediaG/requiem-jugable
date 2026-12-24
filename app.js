/*
 * EL ÚLTIMO VIAJE — reproductor interactivo (controlador del navegador).
 * Contrato de medios (relativo a app/):
 *   media/V01.mp4 … V08.mp4   unidades de 60s, decisiones a los 15/30/45s
 *   media/V06_TERMINAL.mp4 / V06_INDUSTRIAL.mp4
 *                             variantes de escenario de V06 según el
 *                             route_destination fijado en D12 (bridge =
 *                             V06.mp4); las elige Engine.unitSrc
 *   media/D01_A.mp4 …         consecuencia de 8s por cada opción del grafo
 *   media/END_A|B|C.mp4       finales de 45s
 * Flujo: unidad -> (pausa) decisión -> clip de consecuencia -> reanuda la
 * unidad en el mismo segundo -> … -> V08 -> final según ending_rules.
 */
(function () {
  "use strict";
  var Engine = window.ElUltimoViajeEngine;
  var I18n = window.ElUltimoViajeI18n;
  var STORY = window.STORY_DATA;
  var SAVE_KEY = "el-ultimo-viaje:save:v1";
  var PREFS_KEY = "el-ultimo-viaje:prefs:v1";

  var $ = function (id) { return document.getElementById(id); };
  var Core = window.RequiemPlayerCore;
  var video = $("video"), subtitleEl = $("subtitle"), loadingEl = $("loading");
  var maskEl = $("burned-subtitle-mask");
  var startScreen = $("start-screen"), decisionPanel = $("decision-panel");
  var errorScreen = $("error-screen"), endingScreen = $("ending-screen");
  var confirmScreen = $("confirm-screen"), toastEl = $("toast");

  var validation = Engine.validateStory(STORY);
  if (!validation.ok) console.error("story.json inválido:", validation.errors);

  var prefs = loadPrefs();
  var S = freshSession();
  var choosing = false;        // guardia anti doble click/tap/tecla
  var clipContext = null;      // {kind, src, startAt, label} para retry/skip
  var lastAutosave = 0;
  var confirmAction = null;
  var toastTimer = null;
  var lastError = null;      // {titleKey,textKey,params,retryKey,canSkip} re-traducible
  var confirmSpec = null;    // {titleKey,textKey} re-traducible
  var startSave = null;      // guardado ofrecido en la pantalla de inicio
  var startSaveInvalid = null;

  /* Idioma de interfaz actual y traducción con parámetros. */
  function t(key, params) { return I18n.t(prefs.uiLang, key, params); }
  function optLabel(decisionId, option) {
    return I18n.optionLabel(prefs.uiLang, decisionId, option);
  }

  function freshSession() {
    return {
      phase: "idle",           // idle|unit|decision|consequence|ending|finished
      unitIndex: 0,
      state: Engine.createInitialState(STORY),
      choices: [],             // registro de elecciones
      pendingDecision: null,   // decisión abierta en pantalla
      consequenceOf: null,     // {decision, option} mientras suena la consecuencia
      ending: null,
      lastSnapshot: null       // estado antes de la última decisión (replay)
    };
  }
  function unit() { return STORY.units[S.unitIndex]; }
  function decidedIds() { return S.choices.map(function (c) { return c.decision_id; }); }
  function nextDecisionInUnit() {
    var done = decidedIds();
    for (var i = 0; i < unit().decisions.length; i++) {
      var d = Engine.decisionById(STORY, unit().decisions[i]);
      if (done.indexOf(d.id) === -1) return d;
    }
    return null;
  }
  function fmt(s) {
    s = Math.max(0, Math.floor(s || 0));
    return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  }
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 3400);
  }

  /* ---------- preferencias y guardado (localStorage) ---------- */
  function loadPrefs() {
    var base = { volume: 1, muted: false, cc: true };
    try {
      var p = JSON.parse(localStorage.getItem(PREFS_KEY) || "{}");
      base = { volume: typeof p.volume === "number" ? p.volume : 1,
               muted: !!p.muted, cc: p.cc !== false };
    } catch (e) { /* sin storage: valores por defecto */ }
    /* navigator.language(s) solo sugiere; la selección manual guardada
     * manda. Audio/subtítulos son independientes entre sí y de la UI. */
    var nav = (navigator.languages && navigator.languages.length)
      ? navigator.languages : [navigator.language];
    var lang = I18n.loadLanguagePrefs(localStorage, nav, STORY);
    return Object.assign(base, lang);
  }
  function savePrefs() {
    /* Solo se persiste la selección manual (serializePrefs): la sugerencia
     * del navegador no se convierte en elección guardada. */
    try { I18n.saveLanguagePrefs(localStorage, prefs); } catch (e) { /* sin storage */ }
  }
  function buildSave() {
    return {
      save_version: 1,
      story_version: STORY.story_version,
      saved_at: new Date().toISOString(),
      phase: S.phase === "idle" ? "unit" : S.phase,
      unit_index: S.unitIndex,
      unit_time: S.phase === "unit" || S.phase === "decision" ? video.currentTime || 0
        : (S.consequenceOf ? S.consequenceOf.decision.at_s : 0),
      pending_decision_id: S.pendingDecision ? S.pendingDecision.id : null,
      consequence: S.consequenceOf
        ? { decision_id: S.consequenceOf.decision.id, option_id: S.consequenceOf.option.id } : null,
      ending_id: S.ending ? S.ending.id : null,
      state: S.state,
      choices: S.choices,
      last_snapshot: S.lastSnapshot
    };
  }
  function saveGame(feedback) {
    if (S.phase === "idle") return;
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(buildSave()));
      if (feedback) toast(t("msg_saved", { time: new Date().toLocaleTimeString(prefs.uiLang) }));
    } catch (e) {
      if (feedback) toast(t("msg_save_failed"));
    }
  }
  function readSave() {
    var raw;
    try { raw = localStorage.getItem(SAVE_KEY); } catch (e) { return null; }
    if (!raw) return null;
    var save;
    try { save = JSON.parse(raw); } catch (e) { return { invalidKey: "msg_save_corrupt" }; }
    var v = Engine.validateSave(STORY, save);
    if (!v.ok) return { invalidKey: "msg_save_invalid", invalidParams: { error: v.errors[0] } };
    return { save: save };
  }
  function clearSave() { try { localStorage.removeItem(SAVE_KEY); } catch (e) {} }

  /* ---------- reproducción de clips ---------- */
  function setClip(src, startAt, context, autoplay) {
    clipContext = Object.assign({ src: src, startAt: startAt || 0 }, context || {});
    errorScreen.hidden = true;
    loadingEl.hidden = false;
    var onMeta = function () {
      video.removeEventListener("loadedmetadata", onMeta);
      if (clipContext && clipContext.startAt > 0) {
        try { video.currentTime = clipContext.startAt; } catch (e) {}
      }
      updateProgressUI();
    };
    video.addEventListener("loadedmetadata", onMeta, { once: true });
    video.src = src;
    video.load();
    applyVolumeAndCC();
    if (autoplay !== false) playVideo();
    updateChapterUI();
  }
  function playVideo() {
    var p = video.play();
    if (p && p.catch) p.catch(function () {
      // Autoplay bloqueado: botón de continuar real, no un callejón sin salida.
      loadingEl.hidden = true;
      showError("msg_autoplay_title", "msg_autoplay_text", null, "msg_continue", false);
    });
  }
  function loadUnit(index, startAt, autoplay) {
    S.unitIndex = index;
    S.phase = "unit";
    S.pendingDecision = null;
    S.consequenceOf = null;
    decisionPanel.hidden = true;
    // unitSrc resuelve la variante de escenario de V06 según
    // state.route_destination (D12); el resto de unidades usa su src.
    // Pasa por aquí toda entrada a una unidad: avance, reanudar tras
    // consecuencia, repetir decisión y recuperar guardado.
    setClip(Engine.unitSrc(STORY, unit(), S.state), startAt || 0,
      { kind: "unit", label: unit().id }, autoplay);
    renderSide();
  }
  function resumeUnitAfterConsequence() {
    var at = S.consequenceOf ? S.consequenceOf.decision.at_s : 0;
    var idx = S.unitIndex;
    loadUnit(idx, Math.min(at + 0.04, unit().duration_s - 0.1), true);
    saveGame(false);
  }
  function startEnding() {
    S.ending = Engine.selectEnding(STORY, S.state);
    S.phase = "ending";
    decisionPanel.hidden = true;
    setClip(S.ending.src, 0, { kind: "ending", label: S.ending.id }, true);
    saveGame(false);
    renderSide();
  }
  function finishChapter() {
    S.phase = "finished";
    if (window.RequiemBridge && S.ending) window.RequiemBridge.onEnding(S.ending);
    video.pause();
    renderEnding();
    endingScreen.hidden = false;
    saveGame(false);
    renderSide();
    updateSubtitle();
  }
  function signed(n) { return (n > 0 ? "+" : "") + n; }
  function renderEnding() {
    if (!S.ending) return;
    var text = I18n.endingText(prefs.uiLang, S.ending);
    $("ending-title").textContent = text.title;
    $("ending-summary").textContent = text.summary;
    $("ending-stats").textContent = t("ending_stats", {
      count: S.choices.length, rafa: signed(S.state.trust_rafa),
      ines: signed(S.state.trust_ines), alert: S.state.receiver_alert
    });
  }

  /* ---------- decisiones ---------- */
  /* Precarga de consecuencias: al abrir la decisión, los clips de cada
   * opción ya se están descargando para transición inmediata al tocar. */
  var preloaded = {};
  function preloadClip(src) {
    if (!src || preloaded[src]) return; preloaded[src] = true;
    var v = document.createElement("video");
    v.preload = "auto"; v.muted = true; v.src = src;
  }
  function openDecision(decision) {
    decision.options.forEach(function (o) { preloadClip(o.consequence_src); });
    S.phase = "decision";
    S.pendingDecision = decision;
    choosing = false;
    video.pause();
    try { video.currentTime = decision.at_s; } catch (e) {}
    renderDecision();
    decisionPanel.hidden = false;
    $("decision-prompt").focus({ preventScroll: true });
    updatePlayPauseUI(); updateChapterUI(); updateSubtitle();
    saveGame(false);
  }
  /* Solo repinta textos: no toca fase, elección en curso ni el vídeo, así
   * cambiar de idioma con la decisión abierta no pierde el estado. */
  function renderDecision() {
    var decision = S.pendingDecision;
    if (!decision) return;
    $("decision-id").textContent = t("decision_word") + " " + decision.id;
    $("decision-count").textContent = (S.choices.length + 1) + " / 24";
    $("decision-prompt").textContent = I18n.decisionPrompt(prefs.uiLang, decision);
    var box = $("decision-options");
    box.innerHTML = "";
    decision.options.forEach(function (option, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "decision-option";
      btn.dataset.optionId = option.id;
      btn.disabled = choosing;
      btn.setAttribute("aria-label",
        t("option_aria", { n: i + 1, label: optLabel(decision.id, option) }));
      var key = document.createElement("span"); key.className = "key"; key.textContent = String(i + 1);
      var label = document.createElement("span");
      label.textContent = optLabel(decision.id, option);
      btn.appendChild(key); btn.appendChild(label);
      btn.addEventListener("click", function () { choose(option); });
      box.appendChild(btn);
    });
  }
  function choose(option) {
    if (S.phase !== "decision" || !S.pendingDecision || choosing) return;
    choosing = true;
    var decision = S.pendingDecision;
    // Deshabilitar tras la primera selección válida (anti doble transición).
    Array.prototype.forEach.call(decisionPanel.querySelectorAll("button"), function (b) { b.disabled = true; });
    S.lastSnapshot = {
      unit_index: S.unitIndex, decision_id: decision.id,
      state_before: Engine.clone(S.state), choices_before: S.choices.length
    };
    S.state = Engine.applyEffects(STORY, S.state, option.effects);
    S.choices.push({
      decision_id: decision.id, option_id: option.id, label: option.label,
      prompt: decision.prompt, unit_id: decision.unit_id, at_s: decision.at_s,
      chosen_at: new Date().toISOString(), state_after: Engine.clone(S.state)
    });
    S.pendingDecision = null;
    if (window.RequiemBridge) window.RequiemBridge.onDecision(decision, option);
    S.phase = "consequence";
    S.consequenceOf = { decision: decision, option: option };
    decisionPanel.hidden = true;
    renderSide();
    saveGame(false);
    setClip(option.consequence_src, 0,
      { kind: "consequence", label: decision.id + "_" + option.id }, true);
  }
  function repeatLastDecision() {
    if (!S.lastSnapshot) { toast(t("msg_repeat_none")); return; }
    var snap = S.lastSnapshot;
    var decision = Engine.decisionById(STORY, snap.decision_id);
    S.state = Engine.clone(snap.state_before);
    S.choices = S.choices.slice(0, snap.choices_before);
    S.lastSnapshot = null;
    S.ending = null;
    endingScreen.hidden = true; startScreen.hidden = true;
    loadUnit(snap.unit_index, decision.at_s, false);
    openDecision(decision);
    toast(t("msg_repeat", { id: decision.id }));
  }

  /* ---------- errores de clip / recuperación ---------- */
  function showError(titleKey, textKey, params, retryKey, canSkip) {
    lastError = { titleKey: titleKey, textKey: textKey, params: params || {},
                  retryKey: retryKey || "retry_btn", canSkip: canSkip };
    renderError();
    errorScreen.hidden = false;
    loadingEl.hidden = true;
  }
  function renderError() {
    if (!lastError) return;
    $("error-title").textContent = t(lastError.titleKey, lastError.params);
    $("error-text").textContent = t(lastError.textKey, lastError.params);
    $("btn-error-retry").textContent = t(lastError.retryKey);
    $("btn-error-skip").textContent = t("skip_clip_btn");
    $("btn-error-skip").hidden = lastError.canSkip === false;
  }
  video.addEventListener("error", function () {
    if (!clipContext || S.phase === "idle") return;
    showError("error_title", "msg_clip_error_text",
      { src: clipContext.src }, "retry_btn", true);
  }, true);
  $("btn-error-retry").addEventListener("click", function () {
    errorScreen.hidden = true;
    if (!clipContext) return;
    if (video.readyState >= 2 && video.src) { playVideo(); return; }
    setClip(clipContext.src, clipContext.startAt, clipContext, true);
  });
  $("btn-error-skip").addEventListener("click", function () {
    errorScreen.hidden = true;
    skipCurrentClip();
  });
  function skipCurrentClip() {
    if (!clipContext) return;
    if (clipContext.kind === "consequence") resumeUnitAfterConsequence();
    else if (clipContext.kind === "ending") finishChapter();
    else if (clipContext.kind === "unit") {
      var d = nextDecisionInUnit();
      if (d) openDecision(d);
      else if (S.unitIndex < STORY.units.length - 1) loadUnit(S.unitIndex + 1, 0, true);
      else startEnding();
    }
  }

  /* ---------- eventos del vídeo ---------- */
  video.addEventListener("waiting", function () { loadingEl.hidden = false; });
  video.addEventListener("canplay", function () { loadingEl.hidden = true; });
  video.addEventListener("playing", function () { loadingEl.hidden = true; updatePlayPauseUI(); });
  video.addEventListener("pause", function () { updatePlayPauseUI(); saveGame(false); });
  video.addEventListener("loadedmetadata", updateProgressUI);
  video.addEventListener("timeupdate", function () {
    updateProgressUI(); updateSubtitle(); updateChapterUI();
    if (S.phase === "unit") {
      var d = nextDecisionInUnit();
      if (Core.shouldOpenDecision(d, video.currentTime, S.phase)) { openDecision(d); return; }
      var now = Date.now();
      if (now - lastAutosave > 5000) { lastAutosave = now; saveGame(false); }
    }
  });
  /* Pausa precisa por fotograma (requestVideoFrameCallback): timeupdate
   * solo llega ~4 veces/s y podría pasar de largo el punto 15/30/45. */
  if (typeof video.requestVideoFrameCallback === "function") {
    var frameTick = function () {
      if (S.phase === "unit") {
        var d = nextDecisionInUnit();
        if (Core.shouldOpenDecision(d, video.currentTime, S.phase)) openDecision(d);
      }
      video.requestVideoFrameCallback(frameTick);
    };
    video.requestVideoFrameCallback(frameTick);
  }
  video.addEventListener("ended", function () {
    if (S.phase === "consequence") resumeUnitAfterConsequence();
    else if (S.phase === "ending") finishChapter();
    else if (S.phase === "unit") {
      var d = nextDecisionInUnit();
      if (d) openDecision(d); // por si un seek saltó el punto de decisión
      else if (S.unitIndex < STORY.units.length - 1) loadUnit(S.unitIndex + 1, 0, true);
      else startEnding();
    }
  });

  /* ---------- subtítulos ---------- */
  function currentCues() {
    if (!clipContext) return [];
    var owner = null, cues = [];
    if (clipContext.kind === "unit") { owner = unit().id; cues = unit().subtitles || []; }
    else if (clipContext.kind === "ending" && S.ending) {
      owner = S.ending.id; cues = S.ending.subtitles || [];
    } else if (clipContext.kind === "consequence" && S.consequenceOf) {
      return [{ start_s: 0, end_s: 8, speaker: "",
                text: "[" + optLabel(S.consequenceOf.decision.id, S.consequenceOf.option) + "]" }];
    } else return [];
    return cues.map(function (c, i) {
      return { start_s: c.start_s, end_s: c.end_s,
               speaker: I18n.speakerLabel(prefs.subtitleLang, c.speaker),
               text: I18n.cueText(prefs.subtitleLang, owner, i, c.text) };
    });
  }
  function updateSubtitle() {
    /* Sin duplicar el español quemado en los MP4 (ver i18n.js):
     * es-419 = manda el quemado, sin banda ni cue pintado; otro idioma
     * = banda que tapa el quemado + cue traducido dentro; desactivados
     * = banda sin cue. La banda dura todo el clip porque no se conocen
     * los tiempos de todas las líneas quemadas. */
    var policy = I18n.burnedSubtitlePolicy(prefs.cc, prefs.subtitleLang, S.phase);
    maskEl.hidden = !policy.maskBurned;
    $("stage").classList.toggle("mask-burned", policy.maskBurned);
    if (!policy.paintCue) { subtitleEl.hidden = true; return; }
    var t = video.currentTime || 0;
    var cue = currentCues().filter(function (c) { return t >= c.start_s && t < c.end_s; })[0];
    if (!cue) { subtitleEl.hidden = true; return; }
    subtitleEl.innerHTML = "";
    if (cue.speaker) {
      var sp = document.createElement("span"); sp.className = "speaker"; sp.textContent = cue.speaker;
      subtitleEl.appendChild(sp);
    }
    subtitleEl.appendChild(document.createTextNode(cue.text));
    subtitleEl.hidden = false;
  }

  /* ---------- UI: controles, progreso, registro ---------- */
  function applyVolumeAndCC() {
    video.volume = prefs.volume;
    video.muted = prefs.muted;
    $("volume").value = String(prefs.volume);
    $("btn-mute").textContent = prefs.muted || prefs.volume === 0 ? "🔇" : "🔊";
    $("btn-mute").setAttribute("aria-pressed", String(prefs.muted));
    $("btn-cc").setAttribute("aria-pressed", String(prefs.cc));
    var subSelect = $("lang-subtitles");
    if (subSelect) subSelect.value = prefs.cc ? prefs.subtitleLang : "off";
    // Los cues los pinta el reproductor (mismo texto que los WebVTT de
    // subtitles/): una pista <track> en "showing" duplicaría el texto
    // sobre la banda, así que cualquier pista queda desactivada aquí.
    Array.prototype.forEach.call(video.textTracks || [], function (track) {
      track.mode = "disabled";
    });
    updateSubtitle();
  }
  function updatePlayPauseUI() {
    var btn = $("btn-playpause");
    btn.textContent = video.paused ? "▶" : "⏸";
    btn.disabled = S.phase === "decision" || S.phase === "idle" || S.phase === "finished";
    btn.title = S.phase === "decision" ? t("playpause_decision_title") : t("playpause_title");
  }
  function clipDuration() {
    if (isFinite(video.duration) && video.duration > 0) return video.duration;
    if (!clipContext) return 60;
    if (clipContext.kind === "consequence") return 8;
    if (clipContext.kind === "ending") return 45;
    return 60;
  }
  function updateProgressUI() {
    var dur = clipDuration(), t = video.currentTime || 0;
    $("time-label").textContent = fmt(t) + " / " + fmt(dur);
    var seek = $("seek");
    seek.max = String(dur);
    if (document.activeElement !== seek) seek.value = String(Math.min(t, dur));
    seek.disabled = S.phase === "decision" || S.phase === "idle" || S.phase === "finished";
  }
  function updateChapterUI() {
    var frac;
    if (S.phase === "ending" || S.phase === "finished") frac = 1;
    else {
      var within = S.phase === "consequence" && S.consequenceOf
        ? S.consequenceOf.decision.at_s / 60
        : Math.min((video.currentTime || 0) / 60, 1);
      frac = (S.unitIndex + within) / STORY.units.length;
    }
    $("chapter-fill").style.width = Math.round(frac * 100) + "%";
    var label;
    if (S.phase === "ending" || S.phase === "finished")
      label = t("chapter_ending", {
        title: S.ending ? I18n.endingText(prefs.uiLang, S.ending).title : "",
        count: S.choices.length });
    else if (S.phase === "consequence" && S.consequenceOf)
      label = t("chapter_consequence", {
        id: S.consequenceOf.decision.id,
        label: optLabel(S.consequenceOf.decision.id, S.consequenceOf.option),
        count: S.choices.length });
    else
      label = t("chapter_unit", {
        unit: S.unitIndex + 1, title: I18n.unitTitle(prefs.uiLang, unit()),
        count: S.choices.length });
    $("chapter-label").textContent = label;
  }
  function chip(label, value) {
    var el = document.createElement("span"); el.className = "chip";
    el.appendChild(document.createTextNode(label + " "));
    var b = document.createElement("b"); b.textContent = value; el.appendChild(b);
    return el;
  }
  function renderSide() {
    var chips = $("state-chips"); chips.innerHTML = "";
    chips.appendChild(chip(t("chip_trust_rafa"), signed(S.state.trust_rafa)));
    chips.appendChild(chip(t("chip_trust_ines"), signed(S.state.trust_ines)));
    chips.appendChild(chip(t("chip_receiver_alert"), S.state.receiver_alert + "/3"));
    chips.appendChild(chip(t("chip_key"), t(S.state.has_key ? "chip_key_with" : "chip_key_without")));
    chips.appendChild(chip(t("chip_usb"), t(S.state.has_usb ? "chip_usb_with" : "chip_usb_without")));
    chips.appendChild(chip(t("chip_evidence"),
      t(S.state.evidence_sent ? "chip_evidence_sent" : "chip_evidence_pending")));
    chips.appendChild(chip(t("chip_money"),
      t("money_" + S.state.money_status) || S.state.money_status));
    chips.appendChild(chip(t("chip_route"),
      t("route_" + S.state.route_destination) || S.state.route_destination));
    var list = $("choice-log"); list.innerHTML = "";
    S.choices.forEach(function (c) {
      var li = document.createElement("li");
      var head = document.createElement("span"); head.className = "cid";
      head.textContent = c.decision_id + " · " + c.unit_id + " · " + fmt(c.at_s);
      li.appendChild(head);
      /* El registro se repinta por IDs estables en el idioma actual;
       * label/prompt guardados quedan como respaldo histórico. */
      var dec = Engine.decisionById(STORY, c.decision_id);
      var opt = dec && dec.options.filter(function (o) { return o.id === c.option_id; })[0];
      li.appendChild(document.createTextNode(" — " +
        (opt ? optLabel(c.decision_id, opt) : c.label)));
      var small = document.createElement("small");
      small.textContent = (dec ? I18n.decisionPrompt(prefs.uiLang, dec) : c.prompt) +
        " · " + new Date(c.chosen_at).toLocaleTimeString(prefs.uiLang);
      li.appendChild(small);
      list.appendChild(li);
    });
    $("choice-log-empty").hidden = S.choices.length > 0;
    $("btn-repeat-last").disabled = !S.lastSnapshot;
    updateChapterUI(); updatePlayPauseUI();
  }

  /* ---------- arranque, continuar, reiniciar, rejugar ---------- */
  function startFresh() {
    if (window.RequiemBridge) window.RequiemBridge.onRunStarted(S.choices.length > 0);
    clearSave();
    S = freshSession();
    endingScreen.hidden = true; startScreen.hidden = true;
    decisionPanel.hidden = true; errorScreen.hidden = true;
    loadUnit(0, 0, true);
    saveGame(false);
    toast(t("msg_started"));
  }
  function resumeFromSave(save) {
    S = freshSession();
    S.unitIndex = save.unit_index;
    S.state = Engine.clampState(STORY, save.state);
    S.choices = save.choices || [];
    S.lastSnapshot = save.last_snapshot || null;
    startScreen.hidden = true; endingScreen.hidden = true;
    if (save.phase === "finished" || save.phase === "ending") {
      S.ending = Engine.endingById(STORY, save.ending_id);
      if (save.phase === "finished") { S.phase = "finished"; finishChapter(); return; }
      S.phase = "ending";
      setClip(S.ending.src, 0, { kind: "ending", label: S.ending.id }, true);
    } else if (save.phase === "consequence" && save.consequence) {
      var decision = Engine.decisionById(STORY, save.consequence.decision_id);
      var option = decision.options.filter(function (o) { return o.id === save.consequence.option_id; })[0];
      S.phase = "consequence";
      S.consequenceOf = { decision: decision, option: option };
      setClip(option.consequence_src, 0, { kind: "consequence", label: decision.id + "_" + option.id }, true);
    } else if (save.phase === "decision" && save.pending_decision_id) {
      var d = Engine.decisionById(STORY, save.pending_decision_id);
      loadUnit(save.unit_index, d.at_s, false);
      openDecision(d);
    } else {
      var t = Math.max(0, Math.min(save.unit_time || 0, 59.9));
      loadUnit(save.unit_index, t, true);
    }
    renderSide();
    toast(t("msg_recovered", { unit: S.unitIndex + 1, count: S.choices.length }));
  }
  function askConfirm(titleKey, textKey, action) {
    confirmSpec = { titleKey: titleKey, textKey: textKey };
    renderConfirm();
    confirmAction = action;
    confirmScreen.hidden = false;
    $("btn-confirm-no").focus();
  }
  function renderConfirm() {
    if (!confirmSpec) return;
    $("confirm-title").textContent = t(confirmSpec.titleKey);
    $("confirm-text").textContent = t(confirmSpec.textKey);
  }
  $("btn-confirm-yes").addEventListener("click", function () {
    confirmScreen.hidden = true;
    if (confirmAction) confirmAction();
    confirmAction = null;
  });
  $("btn-confirm-no").addEventListener("click", function () {
    confirmScreen.hidden = true; confirmAction = null;
  });

  var existing = readSave();
  if (existing && existing.invalidKey) {
    clearSave();
    startSaveInvalid = existing;
  } else if (existing && existing.save) {
    var sv0 = existing.save;
    var hasProgress = sv0.choices.length > 0 || sv0.unit_index > 0 ||
      sv0.phase === "ending" || sv0.phase === "finished";
    if (hasProgress) {
      startSave = sv0;
      $("btn-continue").hidden = false;
      $("btn-play-start").hidden = true;
      $("btn-new-game").hidden = false;
      $("btn-continue").addEventListener("click", function () { resumeFromSave(startSave); });
      $("btn-new-game").addEventListener("click", function () {
        askConfirm("confirm_new_title", "confirm_new_text", startFresh);
      });
    }
  }
  function renderStartSaveNote() {
    var note = $("save-note");
    if (startSaveInvalid) {
      note.textContent = t(startSaveInvalid.invalidKey, startSaveInvalid.invalidParams);
      note.hidden = false;
      return;
    }
    if (!startSave) { note.hidden = true; return; }
    $("btn-continue").textContent = startSave.phase === "finished"
      ? t("btn_see_ending") : t("btn_continue_where");
    var text = t("save_note", { unit: startSave.unit_index + 1, count: startSave.choices.length });
    if (startSave.ending_id) {
      var ending = Engine.endingById(STORY, startSave.ending_id);
      if (ending) text += " " + t("save_note_ending",
        { title: I18n.endingText(prefs.uiLang, ending).title });
    }
    note.textContent = text;
    note.hidden = false;
  }
  $("btn-play-start").addEventListener("click", startFresh);
  $("btn-replay").addEventListener("click", startFresh);
  $("btn-explore").addEventListener("click", repeatLastDecision);
  $("btn-repeat-last").addEventListener("click", repeatLastDecision);
  $("btn-ending-log").addEventListener("click", function () {
    document.querySelector(".side").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  function askRestart() {
    if (S.phase === "idle") { startFresh(); return; }
    askConfirm("confirm_restart_title", "confirm_restart_text", startFresh);
  }
  $("btn-restart-top").addEventListener("click", askRestart);
  $("btn-save").addEventListener("click", function () {
    if (S.phase === "idle") { toast(t("msg_save_first")); return; }
    saveGame(true);
  });
  $("btn-download-log").addEventListener("click", function () {
    var payload = {
      chapter: STORY.title, exported_at: new Date().toISOString(),
      languages: { ui: prefs.uiLang, audio: prefs.audioLang,
                   subtitles: prefs.cc ? prefs.subtitleLang : "off" },
      ending: S.ending ? I18n.endingText(prefs.uiLang, S.ending).title : null,
      ending_id: S.ending ? S.ending.id : null,
      state: S.state,
      choices: S.choices.map(function (c) {
        var dec = Engine.decisionById(STORY, c.decision_id);
        var opt = dec && dec.options.filter(function (o) { return o.id === c.option_id; })[0];
        return Object.assign({}, c, {
          prompt_localized: dec ? I18n.decisionPrompt(prefs.uiLang, dec) : c.prompt,
          label_localized: opt ? optLabel(c.decision_id, opt) : c.label
        });
      })
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "el-ultimo-viaje-registro.json";
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  });

  /* ---------- controles ---------- */
  function togglePlayPause() {
    if (S.phase === "decision" || S.phase === "idle" || S.phase === "finished") return;
    if (video.paused) playVideo(); else video.pause();
  }
  $("btn-playpause").addEventListener("click", togglePlayPause);
  video.addEventListener("click", togglePlayPause);
  $("seek").addEventListener("change", function (e) {
    var target = parseFloat(e.target.value);
    if (S.phase === "unit") {
      // No se puede retroceder por delante de una decisión ya tomada en
      // esta unidad: para cambiarla está «Repetir última decisión».
      var done = decidedIds();
      var floor = 0;
      unit().decisions.forEach(function (id) {
        var d = Engine.decisionById(STORY, id);
        if (done.indexOf(id) !== -1) floor = Math.max(floor, d.at_s);
      });
      if (target < floor) { target = floor + 0.04; toast(t("msg_seek_blocked")); }
    }
    try { video.currentTime = target; } catch (err) {}
    updateProgressUI(); updateSubtitle();
  });
  $("volume").addEventListener("input", function (e) {
    prefs.volume = parseFloat(e.target.value);
    prefs.muted = prefs.volume === 0;
    applyVolumeAndCC(); savePrefs();
  });
  $("btn-mute").addEventListener("click", function () {
    prefs.muted = !prefs.muted; applyVolumeAndCC(); savePrefs();
  });
  $("btn-cc").addEventListener("click", function () {
    prefs.cc = !prefs.cc; applyVolumeAndCC(); syncLanguageSelects(); savePrefs();
    toast(t(prefs.cc ? "msg_cc_on" : "msg_cc_off"));
  });
  /* Pantalla completa: fullscreen de elemento donde exista; en Safari
   * de iPhone no existe para un <div> y el fullscreen nativo de vídeo
   * escondería decisiones/banda/controles, así que ahí el botón activa
   * el modo cine CSS (body.cinema), recorrible con tap. */
  function setCinema(on) {
    document.body.classList.toggle("cinema", on);
    $("btn-fullscreen").setAttribute("aria-pressed", String(on));
  }
  $("btn-fullscreen").addEventListener("click", function () {
    var stage = $("stage");
    if (document.fullscreenElement) { document.exitFullscreen(); return; }
    if (document.body.classList.contains("cinema")) { setCinema(false); return; }
    if (stage.requestFullscreen) {
      var p = stage.requestFullscreen();
      if (p && p.catch) p.catch(function () { setCinema(true); });
    } else setCinema(true);
  });
  document.addEventListener("fullscreenchange", function () {
    $("btn-fullscreen").setAttribute("aria-pressed",
      String(!!document.fullscreenElement));
  });

  /* ---------- teclado: 1/2/3 decide; espacio pausa; C/M/F ---------- */
  document.addEventListener("keydown", function (e) {
    var tag = (e.target && e.target.tagName) || "";
    if (e.key === "Escape" && document.body.classList.contains("cinema")) {
      setCinema(false); return;
    }
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
    if (S.phase === "decision" && S.pendingDecision) {
      var buttons = decisionPanel.querySelectorAll(".decision-option");
      var focused = Array.prototype.indexOf.call(buttons, document.activeElement);
      var action = Core.keyAction(e.key, S.pendingDecision.options.length,
        focused === -1 ? 0 : focused);
      if (action) {
        e.preventDefault();
        if (action.type === "choose") choose(S.pendingDecision.options[action.index]);
        else if (buttons[action.index]) buttons[action.index].focus();
      }
      return;
    }
    if (e.key === " " || e.key.toLowerCase() === "k") {
      if (tag === "BUTTON") return; // el botón enfocado ya responde a Espacio
      e.preventDefault(); togglePlayPause();
    } else if (e.key.toLowerCase() === "c") $("btn-cc").click();
    else if (e.key.toLowerCase() === "m") $("btn-mute").click();
    else if (e.key.toLowerCase() === "f") $("btn-fullscreen").click();
  });

  /* ---------- sistema internacional ----------
   * Cambiar idioma (UI/audio/subtítulos) durante la reproducción solo
   * repinta textos y subtítulo actual: no toca video.src, currentTime,
   * fase, estado ni elecciones. La selección manual se persiste en
   * localStorage y sobrevive a unidades, ramas, finales y sesiones. */
  function fillSelect(select, options, value) {
    select.innerHTML = "";
    options.forEach(function (o) {
      var el = document.createElement("option");
      el.value = o.tag; el.textContent = o.label; el.disabled = o.disabled;
      select.appendChild(el);
    });
    select.value = value;
  }
  function buildLanguageSelects() {
    fillSelect($("lang-ui"), I18n.languageOptions("ui", prefs.uiLang, STORY), prefs.uiLang);
    fillSelect($("lang-audio"), I18n.languageOptions("audio", prefs.uiLang, STORY), prefs.audioLang);
    var subOptions = [{ tag: "off", label: t("subtitles_off"), disabled: false }]
      .concat(I18n.languageOptions("subtitles", prefs.uiLang, STORY));
    fillSelect($("lang-subtitles"), subOptions, prefs.cc ? prefs.subtitleLang : "off");
    $("lang-ui").setAttribute("aria-label", t("language_label"));
    $("lang-audio").setAttribute("aria-label", t("audio_label"));
    $("lang-subtitles").setAttribute("aria-label", t("subtitles_label"));
  }
  function syncLanguageSelects() {
    $("lang-ui").value = prefs.uiLang;
    $("lang-audio").value = prefs.audioLang;
    $("lang-subtitles").value = prefs.cc ? prefs.subtitleLang : "off";
  }
  function applyLanguage() {
    /* Reconstruir los <option> no debe robar el foco al teclado. */
    var focusId = document.activeElement && document.activeElement.id;
    document.documentElement.lang = prefs.uiLang;
    document.title = t("doc_title");
    var meta = $("meta-description");
    if (meta) meta.setAttribute("content", t("meta_description"));
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n]"), function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-html]"), function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-aria]"), function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-i18n-title]"), function (el) {
      el.title = t(el.getAttribute("data-i18n-title"));
    });
    buildLanguageSelects();
    renderStartSaveNote();
    if (S.pendingDecision) renderDecision();
    if (!errorScreen.hidden) renderError();
    if (!confirmScreen.hidden) renderConfirm();
    if (S.ending) renderEnding();
    renderSide();
    updateChapterUI(); updatePlayPauseUI(); updateSubtitle();
    if (focusId && document.activeElement !== $(focusId) && $(focusId))
      $(focusId).focus({ preventScroll: true });
  }
  $("lang-ui").addEventListener("change", function (e) {
    if (!I18n.isSupported(e.target.value)) { syncLanguageSelects(); return; }
    prefs.uiLang = e.target.value;
    prefs.manual.ui = true;
    savePrefs(); applyLanguage();
    toast(t("msg_language", { name: I18n.languageName(prefs.uiLang) }));
  });
  $("lang-audio").addEventListener("change", function (e) {
    /* Solo audio verificado: hoy únicamente el original es-419. Las demás
     * opciones están deshabilitadas; esto es la segunda barrera. */
    if (!I18n.isAudioAvailable(e.target.value)) { syncLanguageSelects(); return; }
    prefs.audioLang = e.target.value;
    prefs.manual.audio = true;
    savePrefs(); syncLanguageSelects();
    toast(t("msg_audio", { name: I18n.languageName(prefs.audioLang) }));
  });
  $("lang-subtitles").addEventListener("change", function (e) {
    if (e.target.value === "off") {
      prefs.cc = false;
    } else if (I18n.isSubtitleComplete(e.target.value, STORY)) {
      prefs.subtitleLang = e.target.value;
      prefs.cc = true;
      prefs.manual.subtitles = true;
    } else { syncLanguageSelects(); return; }
    savePrefs(); applyVolumeAndCC(); syncLanguageSelects(); updateSubtitle();
    toast(prefs.cc
      ? t("msg_subtitles", { name: I18n.languageName(prefs.subtitleLang) })
      : t("msg_cc_off"));
  });

  window.addEventListener("beforeunload", function () { saveGame(false); });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) saveGame(false);
  });

  /* Navegador interno de red social (TikTok/Instagram/Facebook/X…):
   * sus overlays nativos NO los controla esta web y pueden tapar las
   * decisiones. No se simula compatibilidad: se avisa en flujo (sin
   * tapar nada) y se ofrece abrir la misma URL en el navegador del
   * sistema. La detección por UA es heurística y puede fallar; por eso
   * el aviso es descartable y nunca bloquea el juego. */
  (function inAppBrowserNotice() {
    var ua = navigator.userAgent || "";
    var inApp = /FBAN|FBAV|FB_IAB|Instagram|musical_ly|TikTok|Bytedance|Twitter|Line\/|MicroMessenger|Snapchat|Pinterest/i.test(ua);
    if (!inApp) return;
    try { if (sessionStorage.getItem("requiem:inapp-dismissed")) return; } catch (e) {}
    var banner = $("inapp-banner"), open = $("inapp-open"), dismiss = $("inapp-dismiss");
    if (!banner || !open || !dismiss) return;
    open.href = window.location.href;
    banner.hidden = false;
    dismiss.addEventListener("click", function () {
      banner.hidden = true;
      try { sessionStorage.setItem("requiem:inapp-dismissed", "1"); } catch (e) {}
    });
  })();

  applyLanguage();
  applyVolumeAndCC();
  renderSide();
  updateProgressUI();
})();
