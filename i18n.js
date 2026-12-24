/*
 * EL ÚLTIMO VIAJE — sistema internacional de idiomas (i18n).
 * Manifiesto: paquete-intl/MANIFIESTOS/09_INTERNATIONAL_LANGUAGE_MANIFEST.json
 * Idiomas: es-419 (original), en-US, pt-BR, fr-FR, de-DE, it-IT.
 *
 * Invariantes del manifiesto:
 *  - IDs estables de decisión/opción/cue y el mismo grafo para todos los
 *    idiomas: aquí solo viven textos, nunca estructura ni efectos.
 *  - Ningún idioma no verificado se expone como disponible:
 *      · AUDIO: solo existe la pista original es-419. Los demás idiomas
 *        aparecen en el selector de audio DESHABILITADOS y etiquetados
 *        «próximamente» (decisión documentada en README): nunca se
 *        presentan como doblaje disponible.
 *      · SUBTÍTULOS: un idioma solo se marca disponible si su traducción
 *        cubre TODOS los cues existentes (isSubtitleComplete); si falta
 *        un solo cue, deja de ofrecerse.
 *  - Detección (navigator.language/s) = solo sugerencia. La selección
 *    manual manda y es la única que se persiste en localStorage; la
 *    sugerencia no se guarda, así un cambio de idioma del navegador
 *    sigue pudiendo sugerir en la próxima visita sin selección manual.
 * Funciona en el navegador (window.ElUltimoViajeI18n) y en Node (require).
 */
(function (global) {
  "use strict";

  var DEFAULT_LANGUAGE = "es-419";
  var PREFS_KEY = "el-ultimo-viaje:prefs:v1";
  var LANGUAGES = [
    { tag: "es-419", name: "Español latinoamericano", role: "original" },
    { tag: "en-US", name: "English (US)", role: "target" },
    { tag: "pt-BR", name: "Português (Brasil)", role: "target" },
    { tag: "fr-FR", name: "Français", role: "target" },
    { tag: "de-DE", name: "Deutsch", role: "target" },
    { tag: "it-IT", name: "Italiano", role: "target" }
  ];
  var TAGS = LANGUAGES.map(function (l) { return l.tag; });
  /* Única pista de audio existente/verificada: la original. */
  var AUDIO_AVAILABLE = {
    "es-419": true, "en-US": false, "pt-BR": false,
    "fr-FR": false, "de-DE": false, "it-IT": false
  };
  var BASE_TO_TAG = {
    es: "es-419", en: "en-US", pt: "pt-BR",
    fr: "fr-FR", de: "de-DE", it: "it-IT"
  };

  var EXPECTED_CUE_COUNTS = {"V01": 10, "V02": 5, "V03": 4, "V04": 4, "V05": 3, "V06": 3, "V07": 3, "V08": 1, "ENDING_EL_TRATO": 1, "ENDING_LA_PRUEBA": 1, "ENDING_EL_DESVIO": 1};
  var STRINGS = {
 "es-419": {
  "ui": {
   "doc_title": "EL ÚLTIMO VIAJE — Capítulo interactivo",
   "meta_description": "Capítulo interactivo de RÉQUIEM: 8 unidades, 24 decisiones, 3 finales.",
   "brand_title": "EL ÚLTIMO VIAJE",
   "brand_subtitle": "RÉQUIEM · capítulo interactivo",
   "save": "Guardar",
   "inapp_notice": "Estás en el navegador interno de una red social: sus botones pueden tapar las decisiones. Para la experiencia completa, ábrelo en tu navegador.",
   "inapp_open": "Abrir en el navegador",
   "inapp_dismiss": "Entendido",
   "save_title": "Guardar progreso",
   "restart": "Reiniciar",
   "restart_title": "Reiniciar desde el inicio",
   "language_label": "Idioma",
   "audio_label": "Audio",
   "subtitles_label": "Subtítulos",
   "coming_soon": "próximamente",
   "subtitles_off": "Desactivados",
   "original": "original",
   "stage_aria": "Reproductor",
   "video_aria": "Vídeo del capítulo",
   "loading_clip": "Cargando clip…",
   "kicker": "NADA ES LO QUE PARECE",
   "start_title": "EL ÚLTIMO<br>VIAJE",
   "lede": "Un sobre, una llave y dos órdenes contrarias.<br>Tú decides en quién confiar: 24 decisiones, 3 finales.",
   "continue_btn": "Continuar",
   "play_btn": "▶ Reproducir",
   "new_game_btn": "Empezar de nuevo",
   "start_hint": "Toca, haz clic o pulsa <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> para decidir · <kbd>Espacio</kbd> pausa · <kbd>C</kbd> subtítulos · <kbd>M</kbd> silencio",
   "decision_word": "DECISIÓN",
   "decision_hint": "Pulsa <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> o toca una opción",
   "option_aria": "Opción {n}: {label}",
   "error_title": "No se pudo reproducir el clip",
   "retry_btn": "Reintentar",
   "skip_clip_btn": "Saltar este clip",
   "ending_kicker": "FINAL",
   "replay_btn": "↻ Rejugar desde el inicio",
   "explore_btn": "Explorar otra ruta (última decisión)",
   "ending_log_btn": "Ver registro de elecciones",
   "confirm_default_title": "¿Seguro?",
   "confirm_yes": "Sí, reiniciar",
   "cancel_btn": "Cancelar",
   "controls_aria": "Controles de reproducción",
   "playpause_aria": "Reproducir o pausar",
   "playpause_title": "Reproducir / pausar",
   "playpause_decision_title": "Pausado: elige una opción para continuar",
   "seek_aria": "Progreso del clip actual",
   "mute_aria": "Silenciar o activar sonido",
   "volume_aria": "Volumen",
   "cc_aria": "Subtítulos sí o no",
   "fullscreen_aria": "Pantalla completa",
   "chapter_progress_aria": "Progreso del capítulo",
   "chapter_unit": "Unidad {unit} de 8 · {title} · Decisiones {count}/24",
   "chapter_consequence": "Consecuencia de {id} · «{label}» · Decisiones {count}/24",
   "chapter_ending": "Final · {title} · Decisiones {count}/24",
   "side_aria": "Registro y estado",
   "log_title": "Registro de elecciones",
   "repeat_last_btn": "↩ Repetir última decisión",
   "download_log_btn": "Descargar registro",
   "state_aria": "Estado actual",
   "log_empty": "Todavía no has tomado ninguna decisión.",
   "side_note": "El progreso se guarda automáticamente en este navegador (localStorage) y puedes continuar donde ibas. El idioma elegido manualmente también se guarda y se mantiene entre unidades, rutas, finales y sesiones.",
   "chip_trust_rafa": "Confianza Rafa",
   "chip_trust_ines": "Confianza Inés",
   "chip_receiver_alert": "Alerta receptor",
   "chip_key": "Llave",
   "chip_key_with": "con Nicolás",
   "chip_key_without": "sin llave",
   "chip_usb": "USB",
   "chip_usb_with": "con Nicolás",
   "chip_usb_without": "sin USB",
   "chip_evidence": "Evidencia",
   "chip_evidence_sent": "enviada",
   "chip_evidence_pending": "sin enviar",
   "chip_money": "Dinero",
   "money_intact": "intacto",
   "money_reduced": "reducido",
   "money_surrendered": "entregado",
   "money_destroyed": "destruido",
   "chip_route": "Ruta",
   "route_undecided": "sin decidir",
   "route_bridge": "puente",
   "route_terminal": "terminal",
   "route_industrial": "zona industrial",
   "msg_saved": "Progreso guardado · {time}",
   "msg_save_failed": "No se pudo guardar (almacenamiento no disponible).",
   "msg_save_corrupt": "Guardado corrupto, se descartó.",
   "msg_save_invalid": "Guardado anterior no válido ({error}), se descartó.",
   "msg_autoplay_title": "El navegador bloqueó la reproducción automática.",
   "msg_autoplay_text": "Pulsa «Continuar» para seguir viendo el capítulo.",
   "msg_continue": "Continuar",
   "msg_clip_error_text": "Falta o no carga «{src}». Comprueba que el archivo existe en app/media/ y reintenta, o salta este clip para seguir la historia.",
   "msg_repeat_none": "Todavía no hay una decisión que repetir.",
   "msg_repeat": "Repite la decisión {id}: elige otra ruta si quieres.",
   "msg_started": "Capítulo iniciado. Primera decisión a los 15 segundos.",
   "msg_recovered": "Progreso recuperado: unidad {unit}, {count}/24 decisiones.",
   "confirm_new_title": "¿Empezar de nuevo?",
   "confirm_new_text": "Se borrará el progreso guardado y el registro de elecciones.",
   "confirm_restart_title": "¿Reiniciar el capítulo?",
   "confirm_restart_text": "Volverás al inicio y se borrará el registro de elecciones de esta ruta.",
   "msg_save_first": "Empieza el capítulo para poder guardar.",
   "msg_seek_blocked": "No puedes retroceder antes de una decisión ya tomada.",
   "msg_cc_on": "Subtítulos activados.",
   "msg_cc_off": "Subtítulos desactivados.",
   "btn_see_ending": "Ver el final alcanzado",
   "btn_continue_where": "Continuar donde ibas",
   "save_note": "Guardado: unidad {unit} de 8 · {count}/24 decisiones",
   "save_note_ending": "· final {title}",
   "ending_stats": "Decisiones tomadas: {count}/24 · Confianza Rafa {rafa} · Confianza Inés {ines} · Alerta del receptor {alert}/3",
   "msg_language": "Idioma: {name}",
   "msg_audio": "Audio: {name}",
   "msg_subtitles": "Subtítulos: {name}",
   "speaker_voice": "VOZ",
   "audio_suffix": "audio"
  },
  "decisions": {
   "D01": {
    "prompt": "¿Muestra Nicolás el mensaje?",
    "options": {
     "A": "Mostrarlo a Rafa",
     "B": "Ocultarlo"
    }
   },
   "D02": {
    "prompt": "¿Pide detener el vehículo?",
    "options": {
     "A": "Ahora",
     "B": "En la próxima calle",
     "C": "No detenerse"
    }
   },
   "D03": {
    "prompt": "¿Qué hace con el sobre?",
    "options": {
     "A": "Lo oculta",
     "B": "Lo deja visible"
    }
   },
   "D04": {
    "prompt": "¿Interrumpe la llamada?",
    "options": {
     "A": "Sí",
     "B": "No"
    }
   },
   "D05": {
    "prompt": "¿Pregunta quién contrató a Rafa?",
    "options": {
     "A": "Preguntar directamente",
     "B": "Inventar una historia",
     "C": "Guardar silencio"
    }
   },
   "D06": {
    "prompt": "¿Envía su ubicación a Inés?",
    "options": {
     "A": "Enviar",
     "B": "No enviar"
    }
   },
   "D07": {
    "prompt": "¿Investiga el coche que los sigue?",
    "options": {
     "A": "Acercarse",
     "B": "Observar desde lejos",
     "C": "Ignorarlo"
    }
   },
   "D08": {
    "prompt": "¿Le cuenta a Rafa lo de la nota?",
    "options": {
     "A": "Contárselo",
     "B": "Ocultarlo"
    }
   },
   "D09": {
    "prompt": "¿Qué hace con la nota?",
    "options": {
     "A": "Guardarla",
     "B": "Destruirla"
    }
   },
   "D10": {
    "prompt": "¿Escucha el audio completo?",
    "options": {
     "A": "Escucharlo",
     "B": "Borrarlo"
    }
   },
   "D11": {
    "prompt": "¿Muestra la USB a Rafa?",
    "options": {
     "A": "Mostrarla",
     "B": "Ocultarla"
    }
   },
   "D12": {
    "prompt": "¿Cambia el destino?",
    "options": {
     "A": "Puente",
     "B": "Terminal",
     "C": "Zona industrial"
    }
   },
   "D13": {
    "prompt": "¿Sale del auto?",
    "options": {
     "A": "Salir",
     "B": "Permanecer"
    }
   },
   "D14": {
    "prompt": "¿Entrega el sobre?",
    "options": {
     "A": "Entregar",
     "B": "Fingir entrega",
     "C": "Negarse"
    }
   },
   "D15": {
    "prompt": "¿Ayuda a Rafa?",
    "options": {
     "A": "Ayudarlo",
     "B": "Protegerse"
    }
   },
   "D16": {
    "prompt": "¿Se reúne con el receptor?",
    "options": {
     "A": "Sí",
     "B": "No"
    }
   },
   "D17": {
    "prompt": "¿Entrega la llave?",
    "options": {
     "A": "Entregar",
     "B": "Ocultar",
     "C": "Lanzarla lejos"
    }
   },
   "D18": {
    "prompt": "¿Revela que tiene la USB?",
    "options": {
     "A": "Revelarlo",
     "B": "Mentir"
    }
   },
   "D19": {
    "prompt": "¿Confía en Rafa?",
    "options": {
     "A": "Confiar",
     "B": "No confiar"
    }
   },
   "D20": {
    "prompt": "¿Envía la evidencia a Inés?",
    "options": {
     "A": "Enviar",
     "B": "Guardar"
    }
   },
   "D21": {
    "prompt": "¿Hace un trato?",
    "options": {
     "A": "Negociar",
     "B": "Rechazar"
    }
   },
   "D22": {
    "prompt": "¿Qué hacer con la evidencia?",
    "options": {
     "A": "Publicar",
     "B": "Entregar",
     "C": "Destruir"
    }
   },
   "D23": {
    "prompt": "¿Quién conserva la llave?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "¿Qué hace Nicolás?",
    "options": {
     "A": "Esperar a la policía",
     "B": "Marcharse"
    }
   }
  },
  "units": {
   "V01": "Interior del automóvil / noche",
   "V02": "Cruce / llamada",
   "V03": "Estación de servicio",
   "V04": "La llave",
   "V05": "El bloqueo",
   "V06": "El destino",
   "V07": "Confrontación",
   "V08": "Resolución"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "EL TRATO",
    "summary": "Nicolás negocia su salida y Rafa queda libre, pero el receptor conserva poder. Al amanecer, un mensaje: «No fue un mal viaje. Fue una entrevista»."
   },
   "ENDING_LA_PRUEBA": {
    "title": "LA PRUEBA",
    "summary": "La evidencia llega a Inés y a tres medios independientes; la operación queda expuesta y Rafa decide declarar."
   },
   "ENDING_EL_DESVIO": {
    "title": "EL DESVÍO",
    "summary": "Nicolás destruye la memoria y abandona la llave en otro lugar. Ambos sobreviven, pero la red no cae."
   }
  },
  "subtitles": {
   "V01": [
    "No cuente el dinero otra vez.",
    "¿Por qué?",
    "Porque cada vez que lo cuenta, parece que tiene menos.",
    "Es que tengo menos.",
    "Entonces deje de comprobarlo.",
    "«NO LLEGUES AL PUENTE»",
    "Cambie de ruta.",
    "No tengo ruta.",
    "¿Entonces qué está siguiendo?",
    "Órdenes. Es más barato que pensar."
   ],
   "V02": [
    "Sigue por avenida central. No tomes el desvío.",
    "Hay tráfico.",
    "No hay tráfico a esta hora.",
    "Entonces alguien está haciendo horas extra.",
    "[Nicolás reconoce la voz de Inés]"
   ],
   "V03": [
    "Dos minutos.",
    "¿Y si tardo tres?",
    "Entonces ya no son dos minutos.",
    "«LA LLAVE NO ABRE UNA PUERTA»"
   ],
   "V04": [
    "Eso no venía en el trato.",
    "¿Cuál trato?",
    "El que no me explicaron.",
    "Si tienes la llave, no llegues al puente. Si llegas, no se la entregues."
   ],
   "V05": [
    "Si abre esa puerta, no la voy a poder cerrar por usted.",
    "¿Y si no la abro?",
    "Entonces veremos cuánto cuesta quedarse."
   ],
   "V06": [
    "No es el dinero. Nunca fue el dinero.",
    "¿Entonces qué quieren?",
    "Que la llave desaparezca. Y que tú parezcas haberla tenido."
   ],
   "V07": [
    "[La llave abre una caja de custodia con registros de pagos y una grabación]",
    "[El dinero era un señuelo para identificar a quien transportaba la llave]",
    "[Rafa confiesa su deuda; no sabía que Nicolás sería el chivo expiatorio]"
   ],
   "V08": [
    "[El estado acumulado determina el final]"
   ],
   "ENDING_EL_TRATO": [
    "«No fue un mal viaje. Fue una entrevista»"
   ],
   "ENDING_LA_PRUEBA": [
    "Por primera vez, no sé cuánto me queda. Y eso está bien."
   ],
   "ENDING_EL_DESVIO": [
    "«Ya sabemos cuál será tu próximo viaje»"
   ]
  }
 },
 "en-US": {
  "ui": {
   "doc_title": "THE LAST TRIP — Interactive chapter",
   "meta_description": "Interactive RÉQUIEM chapter: 8 units, 24 decisions, 3 endings.",
   "brand_title": "THE LAST TRIP",
   "brand_subtitle": "RÉQUIEM · interactive chapter",
   "save": "Save",
   "inapp_notice": "You are in a social app's in-app browser: its buttons can cover the decisions. For the full experience, open it in your browser.",
   "inapp_open": "Open in browser",
   "inapp_dismiss": "Got it",
   "save_title": "Save progress",
   "restart": "Restart",
   "restart_title": "Restart from the beginning",
   "language_label": "Language",
   "audio_label": "Audio",
   "subtitles_label": "Subtitles",
   "coming_soon": "coming soon",
   "subtitles_off": "Off",
   "original": "original",
   "stage_aria": "Player",
   "video_aria": "Chapter video",
   "loading_clip": "Loading clip…",
   "kicker": "NOTHING IS WHAT IT SEEMS",
   "start_title": "THE LAST<br>TRIP",
   "lede": "An envelope, a key and two contradictory orders.<br>You decide who to trust: 24 decisions, 3 endings.",
   "continue_btn": "Continue",
   "play_btn": "▶ Play",
   "new_game_btn": "Start over",
   "start_hint": "Tap, click or press <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> to decide · <kbd>Space</kbd> pause · <kbd>C</kbd> subtitles · <kbd>M</kbd> mute",
   "decision_word": "DECISION",
   "decision_hint": "Press <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> or tap an option",
   "option_aria": "Option {n}: {label}",
   "error_title": "The clip could not be played",
   "retry_btn": "Retry",
   "skip_clip_btn": "Skip this clip",
   "ending_kicker": "ENDING",
   "replay_btn": "↻ Replay from the beginning",
   "explore_btn": "Explore another route (last decision)",
   "ending_log_btn": "View choice log",
   "confirm_default_title": "Are you sure?",
   "confirm_yes": "Yes, restart",
   "cancel_btn": "Cancel",
   "controls_aria": "Playback controls",
   "playpause_aria": "Play or pause",
   "playpause_title": "Play / pause",
   "playpause_decision_title": "Paused: choose an option to continue",
   "seek_aria": "Progress of the current clip",
   "mute_aria": "Mute or unmute",
   "volume_aria": "Volume",
   "cc_aria": "Subtitles on or off",
   "fullscreen_aria": "Fullscreen",
   "chapter_progress_aria": "Chapter progress",
   "chapter_unit": "Unit {unit} of 8 · {title} · Decisions {count}/24",
   "chapter_consequence": "Consequence of {id} · “{label}” · Decisions {count}/24",
   "chapter_ending": "Ending · {title} · Decisions {count}/24",
   "side_aria": "Log and state",
   "log_title": "Choice log",
   "repeat_last_btn": "↩ Repeat last decision",
   "download_log_btn": "Download log",
   "state_aria": "Current state",
   "log_empty": "You haven't made any decisions yet.",
   "side_note": "Your progress is saved automatically in this browser (localStorage) and you can pick up where you left off. A manually chosen language is also saved and kept across units, routes, endings and sessions.",
   "chip_trust_rafa": "Rafa's trust",
   "chip_trust_ines": "Inés's trust",
   "chip_receiver_alert": "Receiver alert",
   "chip_key": "Key",
   "chip_key_with": "with Nicolás",
   "chip_key_without": "no key",
   "chip_usb": "USB drive",
   "chip_usb_with": "with Nicolás",
   "chip_usb_without": "no USB drive",
   "chip_evidence": "Evidence",
   "chip_evidence_sent": "sent",
   "chip_evidence_pending": "not sent",
   "chip_money": "Money",
   "money_intact": "intact",
   "money_reduced": "reduced",
   "money_surrendered": "handed over",
   "money_destroyed": "destroyed",
   "chip_route": "Route",
   "route_undecided": "undecided",
   "route_bridge": "bridge",
   "route_terminal": "terminal",
   "route_industrial": "industrial zone",
   "msg_saved": "Progress saved · {time}",
   "msg_save_failed": "Could not save (storage unavailable).",
   "msg_save_corrupt": "Corrupted save discarded.",
   "msg_save_invalid": "Previous save was invalid ({error}) and was discarded.",
   "msg_autoplay_title": "The browser blocked autoplay.",
   "msg_autoplay_text": "Press “Continue” to keep watching the chapter.",
   "msg_continue": "Continue",
   "msg_clip_error_text": "“{src}” is missing or won't load. Check that the file exists in app/media/ and retry, or skip this clip to keep the story going.",
   "msg_repeat_none": "There is no decision to repeat yet.",
   "msg_repeat": "Repeat decision {id}: choose another route if you like.",
   "msg_started": "Chapter started. First decision at 15 seconds.",
   "msg_recovered": "Progress restored: unit {unit}, {count}/24 decisions.",
   "confirm_new_title": "Start over?",
   "confirm_new_text": "Your saved progress and choice log will be deleted.",
   "confirm_restart_title": "Restart the chapter?",
   "confirm_restart_text": "You will go back to the beginning and this route's choice log will be deleted.",
   "msg_save_first": "Start the chapter before saving.",
   "msg_seek_blocked": "You can't go back before a decision already made.",
   "msg_cc_on": "Subtitles on.",
   "msg_cc_off": "Subtitles off.",
   "btn_see_ending": "See the ending you reached",
   "btn_continue_where": "Continue where you left off",
   "save_note": "Saved: unit {unit} of 8 · {count}/24 decisions",
   "save_note_ending": "· ending {title}",
   "ending_stats": "Decisions made: {count}/24 · Rafa's trust {rafa} · Inés's trust {ines} · Receiver alert {alert}/3",
   "msg_language": "Language: {name}",
   "msg_audio": "Audio: {name}",
   "msg_subtitles": "Subtitles: {name}",
   "speaker_voice": "VOICE",
   "audio_suffix": "audio"
  },
  "decisions": {
   "D01": {
    "prompt": "Does Nicolás show the message?",
    "options": {
     "A": "Show it to Rafa",
     "B": "Hide it"
    }
   },
   "D02": {
    "prompt": "Does he ask to stop the vehicle?",
    "options": {
     "A": "Now",
     "B": "At the next street",
     "C": "Don't stop"
    }
   },
   "D03": {
    "prompt": "What does he do with the envelope?",
    "options": {
     "A": "Hide it",
     "B": "Leave it visible"
    }
   },
   "D04": {
    "prompt": "Does he interrupt the call?",
    "options": {
     "A": "Yes",
     "B": "No"
    }
   },
   "D05": {
    "prompt": "Does he ask who hired Rafa?",
    "options": {
     "A": "Ask directly",
     "B": "Make up a story",
     "C": "Stay silent"
    }
   },
   "D06": {
    "prompt": "Does he send his location to Inés?",
    "options": {
     "A": "Send it",
     "B": "Don't send it"
    }
   },
   "D07": {
    "prompt": "Does he investigate the car following them?",
    "options": {
     "A": "Go closer",
     "B": "Watch from a distance",
     "C": "Ignore it"
    }
   },
   "D08": {
    "prompt": "Does he tell Rafa about the note?",
    "options": {
     "A": "Tell him",
     "B": "Hide it"
    }
   },
   "D09": {
    "prompt": "What does he do with the note?",
    "options": {
     "A": "Keep it",
     "B": "Destroy it"
    }
   },
   "D10": {
    "prompt": "Does he listen to the full audio?",
    "options": {
     "A": "Listen to it",
     "B": "Delete it"
    }
   },
   "D11": {
    "prompt": "Does he show the USB drive to Rafa?",
    "options": {
     "A": "Show it",
     "B": "Hide it"
    }
   },
   "D12": {
    "prompt": "Does he change the destination?",
    "options": {
     "A": "Bridge",
     "B": "Terminal",
     "C": "Industrial zone"
    }
   },
   "D13": {
    "prompt": "Does he get out of the car?",
    "options": {
     "A": "Get out",
     "B": "Stay inside"
    }
   },
   "D14": {
    "prompt": "Does he hand over the envelope?",
    "options": {
     "A": "Hand it over",
     "B": "Pretend to hand it over",
     "C": "Refuse"
    }
   },
   "D15": {
    "prompt": "Does he help Rafa?",
    "options": {
     "A": "Help him",
     "B": "Protect himself"
    }
   },
   "D16": {
    "prompt": "Does he meet the receiver?",
    "options": {
     "A": "Yes",
     "B": "No"
    }
   },
   "D17": {
    "prompt": "Does he hand over the key?",
    "options": {
     "A": "Hand it over",
     "B": "Hide it",
     "C": "Throw it far away"
    }
   },
   "D18": {
    "prompt": "Does he reveal that he has the USB drive?",
    "options": {
     "A": "Reveal it",
     "B": "Lie"
    }
   },
   "D19": {
    "prompt": "Does he trust Rafa?",
    "options": {
     "A": "Trust him",
     "B": "Don't trust him"
    }
   },
   "D20": {
    "prompt": "Does he send the evidence to Inés?",
    "options": {
     "A": "Send it",
     "B": "Keep it"
    }
   },
   "D21": {
    "prompt": "Does he make a deal?",
    "options": {
     "A": "Negotiate",
     "B": "Refuse"
    }
   },
   "D22": {
    "prompt": "What should he do with the evidence?",
    "options": {
     "A": "Publish it",
     "B": "Hand it over",
     "C": "Destroy it"
    }
   },
   "D23": {
    "prompt": "Who keeps the key?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "What does Nicolás do?",
    "options": {
     "A": "Wait for the police",
     "B": "Leave"
    }
   }
  },
  "units": {
   "V01": "Car interior / night",
   "V02": "Crossing / call",
   "V03": "Service station",
   "V04": "The key",
   "V05": "The blockade",
   "V06": "The destination",
   "V07": "Confrontation",
   "V08": "Resolution"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "THE DEAL",
    "summary": "Nicolás negotiates his way out and Rafa goes free, but the receiver keeps his power. At dawn, a message: “It wasn't a bad trip. It was an interview.”"
   },
   "ENDING_LA_PRUEBA": {
    "title": "THE EVIDENCE",
    "summary": "The evidence reaches Inés and three independent media outlets; the operation is exposed and Rafa decides to testify."
   },
   "ENDING_EL_DESVIO": {
    "title": "THE DETOUR",
    "summary": "Nicolás destroys the memory drive and leaves the key somewhere else. Both survive, but the network doesn't fall."
   }
  },
  "subtitles": {
   "V01": [
    "Don't count the money again.",
    "Why?",
    "Because every time you count it, it seems like you have less.",
    "That's because I have less.",
    "Then stop checking.",
    "“DON'T GO TO THE BRIDGE”",
    "Change route.",
    "I don't have a route.",
    "Then what are you following?",
    "Orders. It's cheaper than thinking."
   ],
   "V02": [
    "Keep going down Central Avenue. Don't take the detour.",
    "There's traffic.",
    "There's no traffic at this hour.",
    "Then someone is working overtime.",
    "[Nicolás recognizes Inés's voice]"
   ],
   "V03": [
    "Two minutes.",
    "What if I take three?",
    "Then it's not two minutes anymore.",
    "“THE KEY DOESN'T OPEN A DOOR”"
   ],
   "V04": [
    "That wasn't part of the deal.",
    "What deal?",
    "The one nobody explained to me.",
    "If you have the key, don't go to the bridge. If you do, don't hand it over."
   ],
   "V05": [
    "If you open that door, I won't be able to close it for you.",
    "And if I don't open it?",
    "Then we'll see what staying costs."
   ],
   "V06": [
    "It's not the money. It was never the money.",
    "Then what do they want?",
    "For the key to disappear. And for you to look like you had it."
   ],
   "V07": [
    "[The key opens a custody box with payment records and a recording]",
    "[The money was a decoy to identify whoever was carrying the key]",
    "[Rafa confesses his debt; he didn't know Nicolás would be the scapegoat]"
   ],
   "V08": [
    "[The accumulated state determines the ending]"
   ],
   "ENDING_EL_TRATO": [
    "“It wasn't a bad trip. It was an interview.”"
   ],
   "ENDING_LA_PRUEBA": [
    "For the first time, I don't know how much I have left. And that's fine."
   ],
   "ENDING_EL_DESVIO": [
    "“We already know what your next trip will be.”"
   ]
  }
 },
 "pt-BR": {
  "ui": {
   "doc_title": "A ÚLTIMA VIAGEM — Capítulo interativo",
   "meta_description": "Capítulo interativo de RÉQUIEM: 8 unidades, 24 decisões, 3 finais.",
   "brand_title": "A ÚLTIMA VIAGEM",
   "brand_subtitle": "RÉQUIEM · capítulo interativo",
   "save": "Salvar",
   "inapp_notice": "Você está no navegador interno de uma rede social: os botões dela podem cobrir as decisões. Para a experiência completa, abra no seu navegador.",
   "inapp_open": "Abrir no navegador",
   "inapp_dismiss": "Entendi",
   "save_title": "Salvar progresso",
   "restart": "Reiniciar",
   "restart_title": "Reiniciar do início",
   "language_label": "Idioma",
   "audio_label": "Áudio",
   "subtitles_label": "Legendas",
   "coming_soon": "em breve",
   "subtitles_off": "Desativadas",
   "original": "original",
   "stage_aria": "Reprodutor",
   "video_aria": "Vídeo do capítulo",
   "loading_clip": "Carregando clipe…",
   "kicker": "NADA É O QUE PARECE",
   "start_title": "A ÚLTIMA<br>VIAGEM",
   "lede": "Um envelope, uma chave e duas ordens contrárias.<br>Você decide em quem confiar: 24 decisões, 3 finais.",
   "continue_btn": "Continuar",
   "play_btn": "▶ Reproduzir",
   "new_game_btn": "Começar de novo",
   "start_hint": "Toque, clique ou pressione <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> para decidir · <kbd>Espaço</kbd> pausa · <kbd>C</kbd> legendas · <kbd>M</kbd> silêncio",
   "decision_word": "DECISÃO",
   "decision_hint": "Pressione <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ou toque em uma opção",
   "option_aria": "Opção {n}: {label}",
   "error_title": "Não foi possível reproduzir o clipe",
   "retry_btn": "Tentar de novo",
   "skip_clip_btn": "Pular este clipe",
   "ending_kicker": "FINAL",
   "replay_btn": "↻ Jogar de novo desde o início",
   "explore_btn": "Explorar outra rota (última decisão)",
   "ending_log_btn": "Ver registro de escolhas",
   "confirm_default_title": "Tem certeza?",
   "confirm_yes": "Sim, reiniciar",
   "cancel_btn": "Cancelar",
   "controls_aria": "Controles de reprodução",
   "playpause_aria": "Reproduzir ou pausar",
   "playpause_title": "Reproduzir / pausar",
   "playpause_decision_title": "Pausado: escolha uma opção para continuar",
   "seek_aria": "Progresso do clipe atual",
   "mute_aria": "Silenciar ou ativar o som",
   "volume_aria": "Volume",
   "cc_aria": "Legendas sim ou não",
   "fullscreen_aria": "Tela cheia",
   "chapter_progress_aria": "Progresso do capítulo",
   "chapter_unit": "Unidade {unit} de 8 · {title} · Decisões {count}/24",
   "chapter_consequence": "Consequência de {id} · «{label}» · Decisões {count}/24",
   "chapter_ending": "Final · {title} · Decisões {count}/24",
   "side_aria": "Registro e estado",
   "log_title": "Registro de escolhas",
   "repeat_last_btn": "↩ Repetir última decisão",
   "download_log_btn": "Baixar registro",
   "state_aria": "Estado atual",
   "log_empty": "Você ainda não tomou nenhuma decisão.",
   "side_note": "O progresso é salvo automaticamente neste navegador (localStorage) e você pode continuar de onde parou. O idioma escolhido manualmente também é salvo e mantido entre unidades, rotas, finais e sessões.",
   "chip_trust_rafa": "Confiança Rafa",
   "chip_trust_ines": "Confiança Inés",
   "chip_receiver_alert": "Alerta do receptor",
   "chip_key": "Chave",
   "chip_key_with": "com Nicolás",
   "chip_key_without": "sem chave",
   "chip_usb": "USB",
   "chip_usb_with": "com Nicolás",
   "chip_usb_without": "sem USB",
   "chip_evidence": "Evidência",
   "chip_evidence_sent": "enviada",
   "chip_evidence_pending": "não enviada",
   "chip_money": "Dinheiro",
   "money_intact": "intacto",
   "money_reduced": "reduzido",
   "money_surrendered": "entregue",
   "money_destroyed": "destruído",
   "chip_route": "Rota",
   "route_undecided": "sem decidir",
   "route_bridge": "ponte",
   "route_terminal": "terminal",
   "route_industrial": "zona industrial",
   "msg_saved": "Progresso salvo · {time}",
   "msg_save_failed": "Não foi possível salvar (armazenamento indisponível).",
   "msg_save_corrupt": "Salvamento corrompido descartado.",
   "msg_save_invalid": "Salvamento anterior inválido ({error}), descartado.",
   "msg_autoplay_title": "O navegador bloqueou a reprodução automática.",
   "msg_autoplay_text": "Pressione «Continuar» para seguir assistindo ao capítulo.",
   "msg_continue": "Continuar",
   "msg_clip_error_text": "«{src}» está faltando ou não carrega. Verifique se o arquivo existe em app/media/ e tente de novo, ou pule este clipe para seguir a história.",
   "msg_repeat_none": "Ainda não há uma decisão para repetir.",
   "msg_repeat": "Repita a decisão {id}: escolha outra rota se quiser.",
   "msg_started": "Capítulo iniciado. Primeira decisão aos 15 segundos.",
   "msg_recovered": "Progresso recuperado: unidade {unit}, {count}/24 decisões.",
   "confirm_new_title": "Começar de novo?",
   "confirm_new_text": "O progresso salvo e o registro de escolhas serão apagados.",
   "confirm_restart_title": "Reiniciar o capítulo?",
   "confirm_restart_text": "Você voltará ao início e o registro de escolhas desta rota será apagado.",
   "msg_save_first": "Comece o capítulo para poder salvar.",
   "msg_seek_blocked": "Você não pode voltar antes de uma decisão já tomada.",
   "msg_cc_on": "Legendas ativadas.",
   "msg_cc_off": "Legendas desativadas.",
   "btn_see_ending": "Ver o final alcançado",
   "btn_continue_where": "Continuar de onde parou",
   "save_note": "Salvo: unidade {unit} de 8 · {count}/24 decisões",
   "save_note_ending": "· final {title}",
   "ending_stats": "Decisões tomadas: {count}/24 · Confiança Rafa {rafa} · Confiança Inés {ines} · Alerta do receptor {alert}/3",
   "msg_language": "Idioma: {name}",
   "msg_audio": "Áudio: {name}",
   "msg_subtitles": "Legendas: {name}",
   "speaker_voice": "VOZ",
   "audio_suffix": "áudio"
  },
  "decisions": {
   "D01": {
    "prompt": "Nicolás mostra a mensagem?",
    "options": {
     "A": "Mostrar a Rafa",
     "B": "Escondê-la"
    }
   },
   "D02": {
    "prompt": "Ele pede para parar o veículo?",
    "options": {
     "A": "Agora",
     "B": "Na próxima rua",
     "C": "Não parar"
    }
   },
   "D03": {
    "prompt": "O que ele faz com o envelope?",
    "options": {
     "A": "Esconde",
     "B": "Deixa visível"
    }
   },
   "D04": {
    "prompt": "Ele interrompe a ligação?",
    "options": {
     "A": "Sim",
     "B": "Não"
    }
   },
   "D05": {
    "prompt": "Ele pergunta quem contratou Rafa?",
    "options": {
     "A": "Perguntar diretamente",
     "B": "Inventar uma história",
     "C": "Guardar silêncio"
    }
   },
   "D06": {
    "prompt": "Ele envia sua localização a Inés?",
    "options": {
     "A": "Enviar",
     "B": "Não enviar"
    }
   },
   "D07": {
    "prompt": "Ele investiga o carro que os segue?",
    "options": {
     "A": "Aproximar-se",
     "B": "Observar de longe",
     "C": "Ignorá-lo"
    }
   },
   "D08": {
    "prompt": "Ele conta a Rafa sobre o bilhete?",
    "options": {
     "A": "Contar",
     "B": "Esconder"
    }
   },
   "D09": {
    "prompt": "O que ele faz com o bilhete?",
    "options": {
     "A": "Guardá-lo",
     "B": "Destruí-lo"
    }
   },
   "D10": {
    "prompt": "Ele ouve o áudio completo?",
    "options": {
     "A": "Ouvi-lo",
     "B": "Apagá-lo"
    }
   },
   "D11": {
    "prompt": "Ele mostra o USB a Rafa?",
    "options": {
     "A": "Mostrá-lo",
     "B": "Escondê-lo"
    }
   },
   "D12": {
    "prompt": "Ele muda o destino?",
    "options": {
     "A": "Ponte",
     "B": "Terminal",
     "C": "Zona industrial"
    }
   },
   "D13": {
    "prompt": "Ele sai do carro?",
    "options": {
     "A": "Sair",
     "B": "Permanecer"
    }
   },
   "D14": {
    "prompt": "Ele entrega o envelope?",
    "options": {
     "A": "Entregar",
     "B": "Fingir a entrega",
     "C": "Recusar"
    }
   },
   "D15": {
    "prompt": "Ele ajuda Rafa?",
    "options": {
     "A": "Ajudá-lo",
     "B": "Proteger-se"
    }
   },
   "D16": {
    "prompt": "Ele se reúne com o receptor?",
    "options": {
     "A": "Sim",
     "B": "Não"
    }
   },
   "D17": {
    "prompt": "Ele entrega a chave?",
    "options": {
     "A": "Entregar",
     "B": "Esconder",
     "C": "Jogá-la longe"
    }
   },
   "D18": {
    "prompt": "Ele revela que tem o USB?",
    "options": {
     "A": "Revelar",
     "B": "Mentir"
    }
   },
   "D19": {
    "prompt": "Ele confia em Rafa?",
    "options": {
     "A": "Confiar",
     "B": "Não confiar"
    }
   },
   "D20": {
    "prompt": "Ele envia a evidência a Inés?",
    "options": {
     "A": "Enviar",
     "B": "Guardar"
    }
   },
   "D21": {
    "prompt": "Ele faz um acordo?",
    "options": {
     "A": "Negociar",
     "B": "Recusar"
    }
   },
   "D22": {
    "prompt": "O que fazer com a evidência?",
    "options": {
     "A": "Publicar",
     "B": "Entregar",
     "C": "Destruir"
    }
   },
   "D23": {
    "prompt": "Quem fica com a chave?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "O que Nicolás faz?",
    "options": {
     "A": "Esperar a polícia",
     "B": "Ir embora"
    }
   }
  },
  "units": {
   "V01": "Interior do carro / noite",
   "V02": "Cruzamento / ligação",
   "V03": "Posto de serviço",
   "V04": "A chave",
   "V05": "O bloqueio",
   "V06": "O destino",
   "V07": "Confronto",
   "V08": "Resolução"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "O ACORDO",
    "summary": "Nicolás negocia sua saída e Rafa fica livre, mas o receptor mantém o poder. Ao amanhecer, uma mensagem: «Não foi uma viagem ruim. Foi uma entrevista»."
   },
   "ENDING_LA_PRUEBA": {
    "title": "A PROVA",
    "summary": "A evidência chega a Inés e a três meios independentes; a operação é exposta e Rafa decide depor."
   },
   "ENDING_EL_DESVIO": {
    "title": "O DESVIO",
    "summary": "Nicolás destrói a memória e abandona a chave em outro lugar. Ambos sobrevivem, mas a rede não cai."
   }
  },
  "subtitles": {
   "V01": [
    "Não conte o dinheiro de novo.",
    "Por quê?",
    "Porque cada vez que o conta, parece que tem menos.",
    "É que tenho menos.",
    "Então pare de conferir.",
    "«NÃO CHEGUE À PONTE»",
    "Mude de rota.",
    "Não tenho rota.",
    "Então o que você está seguindo?",
    "Ordens. É mais barato do que pensar."
   ],
   "V02": [
    "Siga pela avenida central. Não pegue o desvio.",
    "Há trânsito.",
    "Não há trânsito a esta hora.",
    "Então alguém está fazendo hora extra.",
    "[Nicolás reconhece a voz de Inés]"
   ],
   "V03": [
    "Dois minutos.",
    "E se eu demorar três?",
    "Então já não são dois minutos.",
    "«A CHAVE NÃO ABRE UMA PORTA»"
   ],
   "V04": [
    "Isso não estava no acordo.",
    "Qual acordo?",
    "O que não me explicaram.",
    "Se você tem a chave, não chegue à ponte. Se chegar, não a entregue."
   ],
   "V05": [
    "Se abrir essa porta, não vou poder fechá-la por você.",
    "E se eu não a abrir?",
    "Então veremos quanto custa ficar."
   ],
   "V06": [
    "Não é o dinheiro. Nunca foi o dinheiro.",
    "Então o que eles querem?",
    "Que a chave desapareça. E que pareça que você a teve."
   ],
   "V07": [
    "[A chave abre uma caixa de custódia com registros de pagamentos e uma gravação]",
    "[O dinheiro era uma isca para identificar quem transportava a chave]",
    "[Rafa confessa sua dívida; não sabia que Nicolás seria o bode expiatório]"
   ],
   "V08": [
    "[O estado acumulado determina o final]"
   ],
   "ENDING_EL_TRATO": [
    "«Não foi uma viagem ruim. Foi uma entrevista»"
   ],
   "ENDING_LA_PRUEBA": [
    "Pela primeira vez, não sei quanto me resta. E está bem assim."
   ],
   "ENDING_EL_DESVIO": [
    "«Já sabemos qual será sua próxima viagem»"
   ]
  }
 },
 "fr-FR": {
  "ui": {
   "doc_title": "LE DERNIER VOYAGE — Chapitre interactif",
   "meta_description": "Chapitre interactif de RÉQUIEM : 8 unités, 24 décisions, 3 fins.",
   "brand_title": "LE DERNIER VOYAGE",
   "brand_subtitle": "RÉQUIEM · chapitre interactif",
   "save": "Sauvegarder",
   "inapp_notice": "Vous êtes dans le navigateur intégré d'un réseau social : ses boutons peuvent masquer les décisions. Pour l'expérience complète, ouvrez-le dans votre navigateur.",
   "inapp_open": "Ouvrir dans le navigateur",
   "inapp_dismiss": "Compris",
   "save_title": "Sauvegarder la progression",
   "restart": "Recommencer",
   "restart_title": "Recommencer depuis le début",
   "language_label": "Langue",
   "audio_label": "Audio",
   "subtitles_label": "Sous-titres",
   "coming_soon": "bientôt",
   "subtitles_off": "Désactivés",
   "original": "original",
   "stage_aria": "Lecteur",
   "video_aria": "Vidéo du chapitre",
   "loading_clip": "Chargement du clip…",
   "kicker": "RIEN N'EST CE QU'IL PARAÎT",
   "start_title": "LE DERNIER<br>VOYAGE",
   "lede": "Une enveloppe, une clé et deux ordres contraires.<br>À toi de décider en qui avoir confiance : 24 décisions, 3 fins.",
   "continue_btn": "Continuer",
   "play_btn": "▶ Lire",
   "new_game_btn": "Recommencer à zéro",
   "start_hint": "Touche, clique ou appuie sur <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> pour décider · <kbd>Espace</kbd> pause · <kbd>C</kbd> sous-titres · <kbd>M</kbd> silence",
   "decision_word": "DÉCISION",
   "decision_hint": "Appuie sur <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> ou touche une option",
   "option_aria": "Option {n} : {label}",
   "error_title": "Impossible de lire le clip",
   "retry_btn": "Réessayer",
   "skip_clip_btn": "Passer ce clip",
   "ending_kicker": "FIN",
   "replay_btn": "↻ Rejouer depuis le début",
   "explore_btn": "Explorer une autre route (dernière décision)",
   "ending_log_btn": "Voir le journal des choix",
   "confirm_default_title": "Tu es sûr ?",
   "confirm_yes": "Oui, recommencer",
   "cancel_btn": "Annuler",
   "controls_aria": "Commandes de lecture",
   "playpause_aria": "Lire ou mettre en pause",
   "playpause_title": "Lecture / pause",
   "playpause_decision_title": "En pause : choisis une option pour continuer",
   "seek_aria": "Progression du clip actuel",
   "mute_aria": "Couper ou réactiver le son",
   "volume_aria": "Volume",
   "cc_aria": "Sous-titres oui ou non",
   "fullscreen_aria": "Plein écran",
   "chapter_progress_aria": "Progression du chapitre",
   "chapter_unit": "Unité {unit} sur 8 · {title} · Décisions {count}/24",
   "chapter_consequence": "Conséquence de {id} · « {label} » · Décisions {count}/24",
   "chapter_ending": "Fin · {title} · Décisions {count}/24",
   "side_aria": "Journal et état",
   "log_title": "Journal des choix",
   "repeat_last_btn": "↩ Répéter la dernière décision",
   "download_log_btn": "Télécharger le journal",
   "state_aria": "État actuel",
   "log_empty": "Tu n'as encore pris aucune décision.",
   "side_note": "La progression est sauvegardée automatiquement dans ce navigateur (localStorage) et tu peux reprendre où tu t'étais arrêté. La langue choisie manuellement est aussi sauvegardée et conservée entre unités, routes, fins et sessions.",
   "chip_trust_rafa": "Confiance Rafa",
   "chip_trust_ines": "Confiance Inés",
   "chip_receiver_alert": "Alerte du destinataire",
   "chip_key": "Clé",
   "chip_key_with": "avec Nicolás",
   "chip_key_without": "sans clé",
   "chip_usb": "Clé USB",
   "chip_usb_with": "avec Nicolás",
   "chip_usb_without": "sans clé USB",
   "chip_evidence": "Preuve",
   "chip_evidence_sent": "envoyée",
   "chip_evidence_pending": "non envoyée",
   "chip_money": "Argent",
   "money_intact": "intact",
   "money_reduced": "réduit",
   "money_surrendered": "remis",
   "money_destroyed": "détruit",
   "chip_route": "Route",
   "route_undecided": "indécise",
   "route_bridge": "pont",
   "route_terminal": "terminal",
   "route_industrial": "zone industrielle",
   "msg_saved": "Progression sauvegardée · {time}",
   "msg_save_failed": "Sauvegarde impossible (stockage indisponible).",
   "msg_save_corrupt": "Sauvegarde corrompue écartée.",
   "msg_save_invalid": "Ancienne sauvegarde invalide ({error}), écartée.",
   "msg_autoplay_title": "Le navigateur a bloqué la lecture automatique.",
   "msg_autoplay_text": "Appuie sur « Continuer » pour continuer le chapitre.",
   "msg_continue": "Continuer",
   "msg_clip_error_text": "« {src} » est manquant ou ne se charge pas. Vérifie que le fichier existe dans app/media/ et réessaie, ou passe ce clip pour continuer l'histoire.",
   "msg_repeat_none": "Il n'y a encore aucune décision à répéter.",
   "msg_repeat": "Répète la décision {id} : choisis une autre route si tu veux.",
   "msg_started": "Chapitre commencé. Première décision à 15 secondes.",
   "msg_recovered": "Progression récupérée : unité {unit}, {count}/24 décisions.",
   "confirm_new_title": "Recommencer à zéro ?",
   "confirm_new_text": "La progression sauvegardée et le journal des choix seront effacés.",
   "confirm_restart_title": "Recommencer le chapitre ?",
   "confirm_restart_text": "Tu reviendras au début et le journal des choix de cette route sera effacé.",
   "msg_save_first": "Commence le chapitre pour pouvoir sauvegarder.",
   "msg_seek_blocked": "Tu ne peux pas revenir avant une décision déjà prise.",
   "msg_cc_on": "Sous-titres activés.",
   "msg_cc_off": "Sous-titres désactivés.",
   "btn_see_ending": "Voir la fin obtenue",
   "btn_continue_where": "Continuer où tu t'étais arrêté",
   "save_note": "Sauvegarde : unité {unit} sur 8 · {count}/24 décisions",
   "save_note_ending": "· fin {title}",
   "ending_stats": "Décisions prises : {count}/24 · Confiance Rafa {rafa} · Confiance Inés {ines} · Alerte du destinataire {alert}/3",
   "msg_language": "Langue : {name}",
   "msg_audio": "Audio : {name}",
   "msg_subtitles": "Sous-titres : {name}",
   "speaker_voice": "VOIX",
   "audio_suffix": "audio"
  },
  "decisions": {
   "D01": {
    "prompt": "Nicolás montre-t-il le message ?",
    "options": {
     "A": "Le montrer à Rafa",
     "B": "Le cacher"
    }
   },
   "D02": {
    "prompt": "Demande-t-il d'arrêter le véhicule ?",
    "options": {
     "A": "Maintenant",
     "B": "À la prochaine rue",
     "C": "Ne pas s'arrêter"
    }
   },
   "D03": {
    "prompt": "Que fait-il de l'enveloppe ?",
    "options": {
     "A": "Il la cache",
     "B": "Il la laisse visible"
    }
   },
   "D04": {
    "prompt": "Interrompt-il l'appel ?",
    "options": {
     "A": "Oui",
     "B": "Non"
    }
   },
   "D05": {
    "prompt": "Demande-t-il qui a engagé Rafa ?",
    "options": {
     "A": "Demander directement",
     "B": "Inventer une histoire",
     "C": "Garder le silence"
    }
   },
   "D06": {
    "prompt": "Envoie-t-il sa position à Inés ?",
    "options": {
     "A": "L'envoyer",
     "B": "Ne pas l'envoyer"
    }
   },
   "D07": {
    "prompt": "Enquête-t-il sur la voiture qui les suit ?",
    "options": {
     "A": "S'approcher",
     "B": "Observer de loin",
     "C": "L'ignorer"
    }
   },
   "D08": {
    "prompt": "Parle-t-il du mot à Rafa ?",
    "options": {
     "A": "Le lui dire",
     "B": "Le cacher"
    }
   },
   "D09": {
    "prompt": "Que fait-il du mot ?",
    "options": {
     "A": "Le garder",
     "B": "Le détruire"
    }
   },
   "D10": {
    "prompt": "Écoute-t-il l'audio en entier ?",
    "options": {
     "A": "L'écouter",
     "B": "L'effacer"
    }
   },
   "D11": {
    "prompt": "Montre-t-il la clé USB à Rafa ?",
    "options": {
     "A": "La montrer",
     "B": "La cacher"
    }
   },
   "D12": {
    "prompt": "Change-t-il de destination ?",
    "options": {
     "A": "Pont",
     "B": "Terminal",
     "C": "Zone industrielle"
    }
   },
   "D13": {
    "prompt": "Sort-il de la voiture ?",
    "options": {
     "A": "Sortir",
     "B": "Rester"
    }
   },
   "D14": {
    "prompt": "Remet-il l'enveloppe ?",
    "options": {
     "A": "La remettre",
     "B": "Faire semblant de la remettre",
     "C": "Refuser"
    }
   },
   "D15": {
    "prompt": "Aide-t-il Rafa ?",
    "options": {
     "A": "L'aider",
     "B": "Se protéger"
    }
   },
   "D16": {
    "prompt": "Rencontre-t-il le destinataire ?",
    "options": {
     "A": "Oui",
     "B": "Non"
    }
   },
   "D17": {
    "prompt": "Remet-il la clé ?",
    "options": {
     "A": "La remettre",
     "B": "La cacher",
     "C": "La jeter au loin"
    }
   },
   "D18": {
    "prompt": "Révèle-t-il qu'il a la clé USB ?",
    "options": {
     "A": "Le révéler",
     "B": "Mentir"
    }
   },
   "D19": {
    "prompt": "Fait-il confiance à Rafa ?",
    "options": {
     "A": "Lui faire confiance",
     "B": "Ne pas lui faire confiance"
    }
   },
   "D20": {
    "prompt": "Envoie-t-il la preuve à Inés ?",
    "options": {
     "A": "L'envoyer",
     "B": "La garder"
    }
   },
   "D21": {
    "prompt": "Conclut-il un accord ?",
    "options": {
     "A": "Négocier",
     "B": "Refuser"
    }
   },
   "D22": {
    "prompt": "Que faire de la preuve ?",
    "options": {
     "A": "La publier",
     "B": "La remettre",
     "C": "La détruire"
    }
   },
   "D23": {
    "prompt": "Qui garde la clé ?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "Que fait Nicolás ?",
    "options": {
     "A": "Attendre la police",
     "B": "Partir"
    }
   }
  },
  "units": {
   "V01": "Intérieur de la voiture / nuit",
   "V02": "Carrefour / appel",
   "V03": "Station-service",
   "V04": "La clé",
   "V05": "Le blocage",
   "V06": "La destination",
   "V07": "Confrontation",
   "V08": "Résolution"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "L'ACCORD",
    "summary": "Nicolás négocie sa sortie et Rafa est libre, mais le destinataire conserve son pouvoir. À l'aube, un message : « Ce n'était pas un mauvais voyage. C'était un entretien »."
   },
   "ENDING_LA_PRUEBA": {
    "title": "LA PREUVE",
    "summary": "La preuve parvient à Inés et à trois médias indépendants ; l'opération est exposée et Rafa décide de témoigner."
   },
   "ENDING_EL_DESVIO": {
    "title": "LE DÉTOUR",
    "summary": "Nicolás détruit la mémoire et abandonne la clé ailleurs. Tous deux survivent, mais le réseau ne tombe pas."
   }
  },
  "subtitles": {
   "V01": [
    "Ne comptez pas l'argent encore une fois.",
    "Pourquoi ?",
    "Parce que chaque fois que vous le comptez, on dirait que vous en avez moins.",
    "C'est que j'en ai moins.",
    "Alors arrêtez de vérifier.",
    "« N'ARRIVE PAS AU PONT »",
    "Changez de route.",
    "Je n'ai pas de route.",
    "Alors qu'est-ce que vous suivez ?",
    "Des ordres. C'est moins cher que réfléchir."
   ],
   "V02": [
    "Continue par l'avenue centrale. Ne prends pas le détour.",
    "Il y a de la circulation.",
    "Il n'y a pas de circulation à cette heure.",
    "Alors quelqu'un fait des heures supplémentaires.",
    "[Nicolás reconnaît la voix d'Inés]"
   ],
   "V03": [
    "Deux minutes.",
    "Et si je mets trois minutes ?",
    "Alors ce ne sont plus deux minutes.",
    "« LA CLÉ N'OUVRE PAS UNE PORTE »"
   ],
   "V04": [
    "Ça ne faisait pas partie de l'accord.",
    "Quel accord ?",
    "Celui qu'on ne m'a pas expliqué.",
    "Si tu as la clé, n'arrive pas au pont. Si tu y arrives, ne la remets pas."
   ],
   "V05": [
    "Si vous ouvrez cette porte, je ne pourrai pas la refermer pour vous.",
    "Et si je ne l'ouvre pas ?",
    "Alors nous verrons combien coûte le fait de rester."
   ],
   "V06": [
    "Ce n'est pas l'argent. Ça n'a jamais été l'argent.",
    "Alors que veulent-ils ?",
    "Que la clé disparaisse. Et que tu aies l'air de l'avoir eue."
   ],
   "V07": [
    "[La clé ouvre un coffre de garde avec des registres de paiements et un enregistrement]",
    "[L'argent était un leurre pour identifier celui qui transportait la clé]",
    "[Rafa avoue sa dette ; il ne savait pas que Nicolás serait le bouc émissaire]"
   ],
   "V08": [
    "[L'état accumulé détermine la fin]"
   ],
   "ENDING_EL_TRATO": [
    "« Ce n'était pas un mauvais voyage. C'était un entretien »"
   ],
   "ENDING_LA_PRUEBA": [
    "Pour la première fois, je ne sais pas combien il me reste. Et c'est bien ainsi."
   ],
   "ENDING_EL_DESVIO": [
    "« Nous savons déjà quel sera ton prochain voyage »"
   ]
  }
 },
 "de-DE": {
  "ui": {
   "doc_title": "DIE LETZTE FAHRT — Interaktives Kapitel",
   "meta_description": "Interaktives RÉQUIEM-Kapitel: 8 Einheiten, 24 Entscheidungen, 3 Enden.",
   "brand_title": "DIE LETZTE FAHRT",
   "brand_subtitle": "RÉQUIEM · interaktives Kapitel",
   "save": "Speichern",
   "inapp_notice": "Du bist im In-App-Browser eines sozialen Netzwerks: Seine Schaltflächen können die Entscheidungen verdecken. Öffne es für das volle Erlebnis in deinem Browser.",
   "inapp_open": "Im Browser öffnen",
   "inapp_dismiss": "Verstanden",
   "save_title": "Fortschritt speichern",
   "restart": "Neustart",
   "restart_title": "Von vorn beginnen",
   "language_label": "Sprache",
   "audio_label": "Audio",
   "subtitles_label": "Untertitel",
   "coming_soon": "demnächst",
   "subtitles_off": "Aus",
   "original": "Original",
   "stage_aria": "Player",
   "video_aria": "Video des Kapitels",
   "loading_clip": "Clip wird geladen…",
   "kicker": "NICHTS IST, WIE ES SCHEINT",
   "start_title": "DIE LETZTE<br>FAHRT",
   "lede": "Ein Umschlag, ein Schlüssel und zwei gegensätzliche Befehle.<br>Du entscheidest, wem du vertraust: 24 Entscheidungen, 3 Enden.",
   "continue_btn": "Weiter",
   "play_btn": "▶ Abspielen",
   "new_game_btn": "Von vorn beginnen",
   "start_hint": "Tippe, klicke oder drücke <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd>, um zu entscheiden · <kbd>Leertaste</kbd> Pause · <kbd>C</kbd> Untertitel · <kbd>M</kbd> stumm",
   "decision_word": "ENTSCHEIDUNG",
   "decision_hint": "Drücke <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> oder tippe auf eine Option",
   "option_aria": "Option {n}: {label}",
   "error_title": "Der Clip konnte nicht abgespielt werden",
   "retry_btn": "Erneut versuchen",
   "skip_clip_btn": "Diesen Clip überspringen",
   "ending_kicker": "ENDE",
   "replay_btn": "↻ Von vorn erneut spielen",
   "explore_btn": "Andere Route erkunden (letzte Entscheidung)",
   "ending_log_btn": "Entscheidungsprotokoll ansehen",
   "confirm_default_title": "Bist du sicher?",
   "confirm_yes": "Ja, neu starten",
   "cancel_btn": "Abbrechen",
   "controls_aria": "Wiedergabesteuerung",
   "playpause_aria": "Abspielen oder pausieren",
   "playpause_title": "Abspielen / Pause",
   "playpause_decision_title": "Pausiert: Wähle eine Option, um weiterzumachen",
   "seek_aria": "Fortschritt des aktuellen Clips",
   "mute_aria": "Stummschalten oder Ton einschalten",
   "volume_aria": "Lautstärke",
   "cc_aria": "Untertitel ein oder aus",
   "fullscreen_aria": "Vollbild",
   "chapter_progress_aria": "Kapitelfortschritt",
   "chapter_unit": "Einheit {unit} von 8 · {title} · Entscheidungen {count}/24",
   "chapter_consequence": "Folge von {id} · „{label}“ · Entscheidungen {count}/24",
   "chapter_ending": "Ende · {title} · Entscheidungen {count}/24",
   "side_aria": "Protokoll und Zustand",
   "log_title": "Entscheidungsprotokoll",
   "repeat_last_btn": "↩ Letzte Entscheidung wiederholen",
   "download_log_btn": "Protokoll herunterladen",
   "state_aria": "Aktueller Zustand",
   "log_empty": "Du hast noch keine Entscheidung getroffen.",
   "side_note": "Der Fortschritt wird automatisch in diesem Browser gespeichert (localStorage), und du kannst dort weitermachen, wo du aufgehört hast. Eine manuell gewählte Sprache wird ebenfalls gespeichert und bleibt über Einheiten, Routen, Enden und Sitzungen hinweg erhalten.",
   "chip_trust_rafa": "Vertrauen Rafa",
   "chip_trust_ines": "Vertrauen Inés",
   "chip_receiver_alert": "Empfänger-Alarm",
   "chip_key": "Schlüssel",
   "chip_key_with": "bei Nicolás",
   "chip_key_without": "kein Schlüssel",
   "chip_usb": "USB-Stick",
   "chip_usb_with": "bei Nicolás",
   "chip_usb_without": "kein USB-Stick",
   "chip_evidence": "Beweis",
   "chip_evidence_sent": "gesendet",
   "chip_evidence_pending": "nicht gesendet",
   "chip_money": "Geld",
   "money_intact": "unversehrt",
   "money_reduced": "reduziert",
   "money_surrendered": "übergeben",
   "money_destroyed": "zerstört",
   "chip_route": "Route",
   "route_undecided": "unentschieden",
   "route_bridge": "Brücke",
   "route_terminal": "Terminal",
   "route_industrial": "Industriegebiet",
   "msg_saved": "Fortschritt gespeichert · {time}",
   "msg_save_failed": "Speichern nicht möglich (Speicher nicht verfügbar).",
   "msg_save_corrupt": "Beschädigter Spielstand verworfen.",
   "msg_save_invalid": "Früherer Spielstand ungültig ({error}), verworfen.",
   "msg_autoplay_title": "Der Browser hat die automatische Wiedergabe blockiert.",
   "msg_autoplay_text": "Drücke „Weiter“, um das Kapitel weiter anzusehen.",
   "msg_continue": "Weiter",
   "msg_clip_error_text": "„{src}“ fehlt oder lädt nicht. Prüfe, ob die Datei in app/media/ existiert, und versuche es erneut, oder überspringe diesen Clip, um die Geschichte fortzusetzen.",
   "msg_repeat_none": "Es gibt noch keine Entscheidung zu wiederholen.",
   "msg_repeat": "Wiederhole Entscheidung {id}: Wähle eine andere Route, wenn du willst.",
   "msg_started": "Kapitel gestartet. Erste Entscheidung nach 15 Sekunden.",
   "msg_recovered": "Fortschritt wiederhergestellt: Einheit {unit}, {count}/24 Entscheidungen.",
   "confirm_new_title": "Von vorn beginnen?",
   "confirm_new_text": "Der gespeicherte Fortschritt und das Entscheidungsprotokoll werden gelöscht.",
   "confirm_restart_title": "Kapitel neu starten?",
   "confirm_restart_text": "Du kehrst zum Anfang zurück, und das Entscheidungsprotokoll dieser Route wird gelöscht.",
   "msg_save_first": "Beginne das Kapitel, um speichern zu können.",
   "msg_seek_blocked": "Du kannst nicht vor eine bereits getroffene Entscheidung zurückspulen.",
   "msg_cc_on": "Untertitel eingeschaltet.",
   "msg_cc_off": "Untertitel ausgeschaltet.",
   "btn_see_ending": "Erreichtes Ende ansehen",
   "btn_continue_where": "Dort weitermachen, wo du aufgehört hast",
   "save_note": "Gespeichert: Einheit {unit} von 8 · {count}/24 Entscheidungen",
   "save_note_ending": "· Ende {title}",
   "ending_stats": "Getroffene Entscheidungen: {count}/24 · Vertrauen Rafa {rafa} · Vertrauen Inés {ines} · Empfänger-Alarm {alert}/3",
   "msg_language": "Sprache: {name}",
   "msg_audio": "Audio: {name}",
   "msg_subtitles": "Untertitel: {name}",
   "speaker_voice": "STIMME",
   "audio_suffix": "Audio"
  },
  "decisions": {
   "D01": {
    "prompt": "Zeigt Nicolás die Nachricht?",
    "options": {
     "A": "Rafa zeigen",
     "B": "Verbergen"
    }
   },
   "D02": {
    "prompt": "Bittet er, das Fahrzeug anzuhalten?",
    "options": {
     "A": "Jetzt",
     "B": "An der nächsten Straße",
     "C": "Nicht anhalten"
    }
   },
   "D03": {
    "prompt": "Was macht er mit dem Umschlag?",
    "options": {
     "A": "Er verbirgt ihn",
     "B": "Er lässt ihn sichtbar liegen"
    }
   },
   "D04": {
    "prompt": "Unterbricht er den Anruf?",
    "options": {
     "A": "Ja",
     "B": "Nein"
    }
   },
   "D05": {
    "prompt": "Fragt er, wer Rafa angeheuert hat?",
    "options": {
     "A": "Direkt fragen",
     "B": "Eine Geschichte erfinden",
     "C": "Schweigen"
    }
   },
   "D06": {
    "prompt": "Sendet er Inés seinen Standort?",
    "options": {
     "A": "Senden",
     "B": "Nicht senden"
    }
   },
   "D07": {
    "prompt": "Untersucht er das Auto, das ihnen folgt?",
    "options": {
     "A": "Sich nähern",
     "B": "Aus der Ferne beobachten",
     "C": "Es ignorieren"
    }
   },
   "D08": {
    "prompt": "Erzählt er Rafa von der Notiz?",
    "options": {
     "A": "Es ihm erzählen",
     "B": "Es verbergen"
    }
   },
   "D09": {
    "prompt": "Was macht er mit der Notiz?",
    "options": {
     "A": "Sie aufbewahren",
     "B": "Sie zerstören"
    }
   },
   "D10": {
    "prompt": "Hört er sich die ganze Audiodatei an?",
    "options": {
     "A": "Anhören",
     "B": "Löschen"
    }
   },
   "D11": {
    "prompt": "Zeigt er Rafa den USB-Stick?",
    "options": {
     "A": "Ihn zeigen",
     "B": "Ihn verbergen"
    }
   },
   "D12": {
    "prompt": "Ändert er das Ziel?",
    "options": {
     "A": "Brücke",
     "B": "Terminal",
     "C": "Industriegebiet"
    }
   },
   "D13": {
    "prompt": "Steigt er aus dem Auto aus?",
    "options": {
     "A": "Aussteigen",
     "B": "Drin bleiben"
    }
   },
   "D14": {
    "prompt": "Übergibt er den Umschlag?",
    "options": {
     "A": "Übergeben",
     "B": "Übergabe vortäuschen",
     "C": "Sich weigern"
    }
   },
   "D15": {
    "prompt": "Hilft er Rafa?",
    "options": {
     "A": "Ihm helfen",
     "B": "Sich selbst schützen"
    }
   },
   "D16": {
    "prompt": "Trifft er sich mit dem Empfänger?",
    "options": {
     "A": "Ja",
     "B": "Nein"
    }
   },
   "D17": {
    "prompt": "Übergibt er den Schlüssel?",
    "options": {
     "A": "Übergeben",
     "B": "Verbergen",
     "C": "Weit wegwerfen"
    }
   },
   "D18": {
    "prompt": "Gibt er zu, dass er den USB-Stick hat?",
    "options": {
     "A": "Es zugeben",
     "B": "Lügen"
    }
   },
   "D19": {
    "prompt": "Vertraut er Rafa?",
    "options": {
     "A": "Ihm vertrauen",
     "B": "Ihm nicht vertrauen"
    }
   },
   "D20": {
    "prompt": "Sendet er Inés den Beweis?",
    "options": {
     "A": "Senden",
     "B": "Aufbewahren"
    }
   },
   "D21": {
    "prompt": "Schließt er einen Deal?",
    "options": {
     "A": "Verhandeln",
     "B": "Ablehnen"
    }
   },
   "D22": {
    "prompt": "Was soll mit dem Beweis geschehen?",
    "options": {
     "A": "Veröffentlichen",
     "B": "Übergeben",
     "C": "Zerstören"
    }
   },
   "D23": {
    "prompt": "Wer behält den Schlüssel?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "Was tut Nicolás?",
    "options": {
     "A": "Auf die Polizei warten",
     "B": "Weggehen"
    }
   }
  },
  "units": {
   "V01": "Autoinnenraum / Nacht",
   "V02": "Kreuzung / Anruf",
   "V03": "Tankstelle",
   "V04": "Der Schlüssel",
   "V05": "Die Blockade",
   "V06": "Das Ziel",
   "V07": "Konfrontation",
   "V08": "Auflösung"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "DER DEAL",
    "summary": "Nicolás handelt seinen Ausweg aus und Rafa kommt frei, aber der Empfänger behält seine Macht. Im Morgengrauen eine Nachricht: „Es war keine schlechte Fahrt. Es war ein Vorstellungsgespräch.“"
   },
   "ENDING_LA_PRUEBA": {
    "title": "DER BEWEIS",
    "summary": "Der Beweis erreicht Inés und drei unabhängige Medien; die Operation wird aufgedeckt und Rafa beschließt auszusagen."
   },
   "ENDING_EL_DESVIO": {
    "title": "DER UMWEG",
    "summary": "Nicolás zerstört den Speicher und lässt den Schlüssel an einem anderen Ort zurück. Beide überleben, aber das Netzwerk fällt nicht."
   }
  },
  "subtitles": {
   "V01": [
    "Zählen Sie das Geld nicht noch einmal.",
    "Warum?",
    "Weil es jedes Mal, wenn Sie es zählen, so aussieht, als hätten Sie weniger.",
    "Ich habe ja auch weniger.",
    "Dann hören Sie auf, es zu prüfen.",
    "„FAHR NICHT ZUR BRÜCKE“",
    "Ändern Sie die Route.",
    "Ich habe keine Route.",
    "Was folgen Sie dann?",
    "Befehlen. Das ist billiger als Nachdenken."
   ],
   "V02": [
    "Fahr weiter über die Zentralavenue. Nimm nicht die Umleitung.",
    "Es gibt Verkehr.",
    "Um diese Uhrzeit gibt es keinen Verkehr.",
    "Dann macht jemand Überstunden.",
    "[Nicolás erkennt Inés' Stimme]"
   ],
   "V03": [
    "Zwei Minuten.",
    "Und wenn ich drei brauche?",
    "Dann sind es keine zwei Minuten mehr.",
    "„DER SCHLÜSSEL ÖFFNET KEINE TÜR“"
   ],
   "V04": [
    "Das gehörte nicht zum Deal.",
    "Welcher Deal?",
    "Der, den mir niemand erklärt hat.",
    "Wenn du den Schlüssel hast, fahr nicht zur Brücke. Wenn du dort ankommst, übergib ihn nicht."
   ],
   "V05": [
    "Wenn Sie diese Tür öffnen, kann ich sie nicht für Sie schließen.",
    "Und wenn ich sie nicht öffne?",
    "Dann sehen wir, was das Bleiben kostet."
   ],
   "V06": [
    "Es ist nicht das Geld. Es war nie das Geld.",
    "Was wollen sie dann?",
    "Dass der Schlüssel verschwindet. Und dass es aussieht, als hättest du ihn gehabt."
   ],
   "V07": [
    "[Der Schlüssel öffnet eine Verwahrungsbox mit Zahlungsunterlagen und einer Aufnahme]",
    "[Das Geld war ein Köder, um zu identifizieren, wer den Schlüssel transportierte]",
    "[Rafa gesteht seine Schulden; er wusste nicht, dass Nicolás der Sündenbock sein würde]"
   ],
   "V08": [
    "[Der angesammelte Zustand bestimmt das Ende]"
   ],
   "ENDING_EL_TRATO": [
    "„Es war keine schlechte Fahrt. Es war ein Vorstellungsgespräch.“"
   ],
   "ENDING_LA_PRUEBA": [
    "Zum ersten Mal weiß ich nicht, wie viel mir bleibt. Und das ist gut so."
   ],
   "ENDING_EL_DESVIO": [
    "„Wir wissen schon, was deine nächste Fahrt sein wird.“"
   ]
  }
 },
 "it-IT": {
  "ui": {
   "doc_title": "L'ULTIMO VIAGGIO — Capitolo interattivo",
   "meta_description": "Capitolo interattivo di RÉQUIEM: 8 unità, 24 decisioni, 3 finali.",
   "brand_title": "L'ULTIMO VIAGGIO",
   "brand_subtitle": "RÉQUIEM · capitolo interattivo",
   "save": "Salva",
   "inapp_notice": "Sei nel browser interno di un social network: i suoi pulsanti possono coprire le decisioni. Per l'esperienza completa, aprilo nel tuo browser.",
   "inapp_open": "Apri nel browser",
   "inapp_dismiss": "Ho capito",
   "save_title": "Salva i progressi",
   "restart": "Ricomincia",
   "restart_title": "Ricomincia dall'inizio",
   "language_label": "Lingua",
   "audio_label": "Audio",
   "subtitles_label": "Sottotitoli",
   "coming_soon": "prossimamente",
   "subtitles_off": "Disattivati",
   "original": "originale",
   "stage_aria": "Lettore",
   "video_aria": "Video del capitolo",
   "loading_clip": "Caricamento clip…",
   "kicker": "NULLA È CIÒ CHE SEMBRA",
   "start_title": "L'ULTIMO<br>VIAGGIO",
   "lede": "Una busta, una chiave e due ordini contrari.<br>Decidi tu di chi fidarti: 24 decisioni, 3 finali.",
   "continue_btn": "Continua",
   "play_btn": "▶ Riproduci",
   "new_game_btn": "Ricomincia da capo",
   "start_hint": "Tocca, fai clic o premi <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> per decidere · <kbd>Spazio</kbd> pausa · <kbd>C</kbd> sottotitoli · <kbd>M</kbd> silenzio",
   "decision_word": "DECISIONE",
   "decision_hint": "Premi <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> o tocca un'opzione",
   "option_aria": "Opzione {n}: {label}",
   "error_title": "Impossibile riprodurre la clip",
   "retry_btn": "Riprova",
   "skip_clip_btn": "Salta questa clip",
   "ending_kicker": "FINALE",
   "replay_btn": "↻ Rigioca dall'inizio",
   "explore_btn": "Esplora un'altra rotta (ultima decisione)",
   "ending_log_btn": "Vedi registro delle scelte",
   "confirm_default_title": "Sei sicuro?",
   "confirm_yes": "Sì, ricomincia",
   "cancel_btn": "Annulla",
   "controls_aria": "Controlli di riproduzione",
   "playpause_aria": "Riproduci o metti in pausa",
   "playpause_title": "Riproduci / pausa",
   "playpause_decision_title": "In pausa: scegli un'opzione per continuare",
   "seek_aria": "Avanzamento della clip attuale",
   "mute_aria": "Silenzia o attiva l'audio",
   "volume_aria": "Volume",
   "cc_aria": "Sottotitoli sì o no",
   "fullscreen_aria": "Schermo intero",
   "chapter_progress_aria": "Avanzamento del capitolo",
   "chapter_unit": "Unità {unit} di 8 · {title} · Decisioni {count}/24",
   "chapter_consequence": "Conseguenza di {id} · «{label}» · Decisioni {count}/24",
   "chapter_ending": "Finale · {title} · Decisioni {count}/24",
   "side_aria": "Registro e stato",
   "log_title": "Registro delle scelte",
   "repeat_last_btn": "↩ Ripeti ultima decisione",
   "download_log_btn": "Scarica registro",
   "state_aria": "Stato attuale",
   "log_empty": "Non hai ancora preso nessuna decisione.",
   "side_note": "I progressi vengono salvati automaticamente in questo browser (localStorage) e puoi continuare da dove eri rimasto. Anche la lingua scelta manualmente viene salvata e si mantiene tra unità, rotte, finali e sessioni.",
   "chip_trust_rafa": "Fiducia Rafa",
   "chip_trust_ines": "Fiducia Inés",
   "chip_receiver_alert": "Allerta del ricevente",
   "chip_key": "Chiave",
   "chip_key_with": "con Nicolás",
   "chip_key_without": "senza chiave",
   "chip_usb": "USB",
   "chip_usb_with": "con Nicolás",
   "chip_usb_without": "senza USB",
   "chip_evidence": "Prova",
   "chip_evidence_sent": "inviata",
   "chip_evidence_pending": "non inviata",
   "chip_money": "Denaro",
   "money_intact": "intatto",
   "money_reduced": "ridotto",
   "money_surrendered": "consegnato",
   "money_destroyed": "distrutto",
   "chip_route": "Rotta",
   "route_undecided": "da decidere",
   "route_bridge": "ponte",
   "route_terminal": "terminal",
   "route_industrial": "zona industriale",
   "msg_saved": "Progressi salvati · {time}",
   "msg_save_failed": "Impossibile salvare (archiviazione non disponibile).",
   "msg_save_corrupt": "Salvataggio corrotto scartato.",
   "msg_save_invalid": "Salvataggio precedente non valido ({error}), scartato.",
   "msg_autoplay_title": "Il browser ha bloccato la riproduzione automatica.",
   "msg_autoplay_text": "Premi «Continua» per continuare a guardare il capitolo.",
   "msg_continue": "Continua",
   "msg_clip_error_text": "«{src}» manca o non si carica. Controlla che il file esista in app/media/ e riprova, oppure salta questa clip per continuare la storia.",
   "msg_repeat_none": "Non c'è ancora nessuna decisione da ripetere.",
   "msg_repeat": "Ripeti la decisione {id}: scegli un'altra rotta se vuoi.",
   "msg_started": "Capitolo iniziato. Prima decisione a 15 secondi.",
   "msg_recovered": "Progressi recuperati: unità {unit}, {count}/24 decisioni.",
   "confirm_new_title": "Ricominciare da capo?",
   "confirm_new_text": "I progressi salvati e il registro delle scelte verranno cancellati.",
   "confirm_restart_title": "Ricominciare il capitolo?",
   "confirm_restart_text": "Tornerai all'inizio e il registro delle scelte di questa rotta verrà cancellato.",
   "msg_save_first": "Inizia il capitolo per poter salvare.",
   "msg_seek_blocked": "Non puoi tornare prima di una decisione già presa.",
   "msg_cc_on": "Sottotitoli attivati.",
   "msg_cc_off": "Sottotitoli disattivati.",
   "btn_see_ending": "Vedi il finale raggiunto",
   "btn_continue_where": "Continua da dove eri rimasto",
   "save_note": "Salvato: unità {unit} di 8 · {count}/24 decisioni",
   "save_note_ending": "· finale {title}",
   "ending_stats": "Decisioni prese: {count}/24 · Fiducia Rafa {rafa} · Fiducia Inés {ines} · Allerta del ricevente {alert}/3",
   "msg_language": "Lingua: {name}",
   "msg_audio": "Audio: {name}",
   "msg_subtitles": "Sottotitoli: {name}",
   "speaker_voice": "VOCE",
   "audio_suffix": "audio"
  },
  "decisions": {
   "D01": {
    "prompt": "Nicolás mostra il messaggio?",
    "options": {
     "A": "Mostrarlo a Rafa",
     "B": "Nasconderlo"
    }
   },
   "D02": {
    "prompt": "Chiede di fermare il veicolo?",
    "options": {
     "A": "Ora",
     "B": "Alla prossima strada",
     "C": "Non fermarsi"
    }
   },
   "D03": {
    "prompt": "Che cosa fa con la busta?",
    "options": {
     "A": "La nasconde",
     "B": "La lascia visibile"
    }
   },
   "D04": {
    "prompt": "Interrompe la chiamata?",
    "options": {
     "A": "Sì",
     "B": "No"
    }
   },
   "D05": {
    "prompt": "Chiede chi ha ingaggiato Rafa?",
    "options": {
     "A": "Chiedere direttamente",
     "B": "Inventare una storia",
     "C": "Restare in silenzio"
    }
   },
   "D06": {
    "prompt": "Invia la sua posizione a Inés?",
    "options": {
     "A": "Inviarla",
     "B": "Non inviarla"
    }
   },
   "D07": {
    "prompt": "Indaga sull'auto che li segue?",
    "options": {
     "A": "Avvicinarsi",
     "B": "Osservare da lontano",
     "C": "Ignorarla"
    }
   },
   "D08": {
    "prompt": "Racconta a Rafa del biglietto?",
    "options": {
     "A": "Raccontarglielo",
     "B": "Nasconderlo"
    }
   },
   "D09": {
    "prompt": "Che cosa fa con il biglietto?",
    "options": {
     "A": "Conservarlo",
     "B": "Distruggerlo"
    }
   },
   "D10": {
    "prompt": "Ascolta l'audio completo?",
    "options": {
     "A": "Ascoltarlo",
     "B": "Cancellarlo"
    }
   },
   "D11": {
    "prompt": "Mostra la USB a Rafa?",
    "options": {
     "A": "Mostrarla",
     "B": "Nasconderla"
    }
   },
   "D12": {
    "prompt": "Cambia destinazione?",
    "options": {
     "A": "Ponte",
     "B": "Terminal",
     "C": "Zona industriale"
    }
   },
   "D13": {
    "prompt": "Scende dall'auto?",
    "options": {
     "A": "Scendere",
     "B": "Restare"
    }
   },
   "D14": {
    "prompt": "Consegna la busta?",
    "options": {
     "A": "Consegnarla",
     "B": "Fingere la consegna",
     "C": "Rifiutare"
    }
   },
   "D15": {
    "prompt": "Aiuta Rafa?",
    "options": {
     "A": "Aiutarlo",
     "B": "Proteggersi"
    }
   },
   "D16": {
    "prompt": "Incontra il ricevente?",
    "options": {
     "A": "Sì",
     "B": "No"
    }
   },
   "D17": {
    "prompt": "Consegna la chiave?",
    "options": {
     "A": "Consegnarla",
     "B": "Nasconderla",
     "C": "Gettarla lontano"
    }
   },
   "D18": {
    "prompt": "Rivela di avere la USB?",
    "options": {
     "A": "Rivelarlo",
     "B": "Mentire"
    }
   },
   "D19": {
    "prompt": "Si fida di Rafa?",
    "options": {
     "A": "Fidarsi",
     "B": "Non fidarsi"
    }
   },
   "D20": {
    "prompt": "Invia la prova a Inés?",
    "options": {
     "A": "Inviarla",
     "B": "Conservarla"
    }
   },
   "D21": {
    "prompt": "Stringe un accordo?",
    "options": {
     "A": "Negoziare",
     "B": "Rifiutare"
    }
   },
   "D22": {
    "prompt": "Che cosa fare con la prova?",
    "options": {
     "A": "Pubblicarla",
     "B": "Consegnarla",
     "C": "Distruggerla"
    }
   },
   "D23": {
    "prompt": "Chi conserva la chiave?",
    "options": {
     "A": "Nicolás",
     "B": "Rafa",
     "C": "Inés"
    }
   },
   "D24": {
    "prompt": "Che cosa fa Nicolás?",
    "options": {
     "A": "Aspettare la polizia",
     "B": "Andarsene"
    }
   }
  },
  "units": {
   "V01": "Interno dell'auto / notte",
   "V02": "Incrocio / chiamata",
   "V03": "Stazione di servizio",
   "V04": "La chiave",
   "V05": "Il blocco",
   "V06": "La destinazione",
   "V07": "Confronto",
   "V08": "Risoluzione"
  },
  "endings": {
   "ENDING_EL_TRATO": {
    "title": "L'ACCORDO",
    "summary": "Nicolás negozia la sua uscita e Rafa resta libero, ma il ricevente conserva il potere. All'alba, un messaggio: «Non è stato un brutto viaggio. È stato un colloquio»."
   },
   "ENDING_LA_PRUEBA": {
    "title": "LA PROVA",
    "summary": "La prova arriva a Inés e a tre mezzi indipendenti; l'operazione viene esposta e Rafa decide di testimoniare."
   },
   "ENDING_EL_DESVIO": {
    "title": "LA DEVIAZIONE",
    "summary": "Nicolás distrugge la memoria e abbandona la chiave in un altro luogo. Entrambi sopravvivono, ma la rete non cade."
   }
  },
  "subtitles": {
   "V01": [
    "Non conti di nuovo il denaro.",
    "Perché?",
    "Perché ogni volta che lo conta, sembra che ne abbia meno.",
    "È che ne ho meno.",
    "Allora smetta di controllarlo.",
    "«NON ARRIVARE AL PONTE»",
    "Cambi rotta.",
    "Non ho una rotta.",
    "Allora che cosa sta seguendo?",
    "Ordini. Costa meno che pensare."
   ],
   "V02": [
    "Continua per il viale centrale. Non prendere la deviazione.",
    "C'è traffico.",
    "Non c'è traffico a quest'ora.",
    "Allora qualcuno sta facendo gli straordinari.",
    "[Nicolás riconosce la voce di Inés]"
   ],
   "V03": [
    "Due minuti.",
    "E se ci metto tre minuti?",
    "Allora non sono più due minuti.",
    "«LA CHIAVE NON APRE UNA PORTA»"
   ],
   "V04": [
    "Questo non era nell'accordo.",
    "Quale accordo?",
    "Quello che non mi hanno spiegato.",
    "Se hai la chiave, non arrivare al ponte. Se ci arrivi, non consegnarla."
   ],
   "V05": [
    "Se apre quella porta, non potrò chiuderla per lei.",
    "E se non la apro?",
    "Allora vedremo quanto costa restare."
   ],
   "V06": [
    "Non è il denaro. Non è mai stato il denaro.",
    "Allora che cosa vogliono?",
    "Che la chiave scompaia. E che sembri che tu l'abbia avuta."
   ],
   "V07": [
    "[La chiave apre una cassetta di custodia con registri di pagamenti e una registrazione]",
    "[Il denaro era un'esca per identificare chi trasportava la chiave]",
    "[Rafa confessa il suo debito; non sapeva che Nicolás sarebbe stato il capro espiatorio]"
   ],
   "V08": [
    "[Lo stato accumulato determina il finale]"
   ],
   "ENDING_EL_TRATO": [
    "«Non è stato un brutto viaggio. È stato un colloquio»"
   ],
   "ENDING_LA_PRUEBA": [
    "Per la prima volta, non so quanto mi resta. E va bene così."
   ],
   "ENDING_EL_DESVIO": [
    "«Sappiamo già quale sarà il tuo prossimo viaggio»"
   ]
  }
 }
};

  function isSupported(tag) { return TAGS.indexOf(tag) !== -1; }
  function languageName(tag) {
    var found = LANGUAGES.filter(function (l) { return l.tag === tag; })[0];
    return found ? found.name : tag;
  }
  /* Normaliza una etiqueta BCP-47 del navegador a uno de los 6 idiomas:
   * coincidencia exacta primero; si no, por idioma base (en-GB -> en-US,
   * es-ES -> es-419, pt-PT -> pt-BR…). Sin coincidencia: null. */
  function normalizeTag(raw) {
    if (!raw || typeof raw !== "string") return null;
    var clean = raw.trim().replace(/_/g, "-");
    if (!clean) return null;
    var lower = clean.toLowerCase();
    for (var i = 0; i < TAGS.length; i++) {
      if (TAGS[i].toLowerCase() === lower) return TAGS[i];
    }
    var base = lower.split("-")[0];
    return BASE_TO_TAG[base] || null;
  }
  /* Sugerencia desde navigator.languages / navigator.language. */
  function detectLanguage(navigatorLanguages) {
    var list = Array.isArray(navigatorLanguages)
      ? navigatorLanguages : [navigatorLanguages];
    for (var i = 0; i < list.length; i++) {
      var tag = normalizeTag(list[i]);
      if (tag) return tag;
    }
    return DEFAULT_LANGUAGE;
  }

  function uiStrings(tag) {
    return (STRINGS[tag] && STRINGS[tag].ui) || STRINGS[DEFAULT_LANGUAGE].ui;
  }
  function t(tag, key, params) {
    var text = uiStrings(tag)[key];
    if (text == null) text = STRINGS[DEFAULT_LANGUAGE].ui[key];
    if (text == null) return key;
    return String(text).replace(/\{(\w+)\}/g, function (m, name) {
      return params && params[name] != null ? String(params[name]) : m;
    });
  }
  function decisionPrompt(tag, decision) {
    var d = STRINGS[tag] && STRINGS[tag].decisions[decision.id];
    return (d && d.prompt) || decision.prompt;
  }
  function optionLabel(tag, decisionId, option) {
    var d = STRINGS[tag] && STRINGS[tag].decisions[decisionId];
    return (d && d.options[option.id]) || option.label;
  }
  function unitTitle(tag, unit) {
    return (STRINGS[tag] && STRINGS[tag].units[unit.id]) || unit.title;
  }
  function endingText(tag, ending) {
    var e = STRINGS[tag] && STRINGS[tag].endings[ending.id];
    return e || { title: ending.title, summary: ending.summary };
  }
  function cueText(tag, ownerId, index, fallback) {
    var cues = STRINGS[tag] && STRINGS[tag].subtitles[ownerId];
    return (cues && cues[index]) || fallback || "";
  }
  /* Los nombres propios no se traducen; «VOZ» y el sufijo «(audio)» sí. */
  function speakerLabel(tag, speaker) {
    if (!speaker) return "";
    if (speaker === "VOZ") return t(tag, "speaker_voice");
    var m = /^(.*) \(audio\)$/.exec(speaker);
    if (m) return m[1] + " (" + t(tag, "audio_suffix") + ")";
    return speaker;
  }

  /* Disponibilidad honesta de subtítulos: completa o no se ofrece.
   * Con story se comprueba contra sus cues reales; sin story, contra el
   * conteo esperado generado desde el grafo. translations permite a los
   * tests simular una traducción incompleta. */
  function isSubtitleComplete(tag, story, translations) {
    var subs = translations || (STRINGS[tag] && STRINGS[tag].subtitles);
    if (!subs) return false;
    var expected = {};
    if (story) {
      story.units.forEach(function (u) { expected[u.id] = (u.subtitles || []).length; });
      story.endings.forEach(function (e) { expected[e.id] = (e.subtitles || []).length; });
    } else {
      expected = EXPECTED_CUE_COUNTS;
    }
    return Object.keys(expected).every(function (owner) {
      var cues = subs[owner];
      return Array.isArray(cues) && cues.length === expected[owner] &&
        cues.every(function (c) { return typeof c === "string" && c.trim().length > 0; });
    });
  }
  function subtitleAvailability(story) {
    var out = {};
    TAGS.forEach(function (tag) { out[tag] = isSubtitleComplete(tag, story); });
    return out;
  }
  function isAudioAvailable(tag, availability) {
    var map = availability || AUDIO_AVAILABLE;
    return map[tag] === true;
  }

  /* Opciones para los selectores. Audio: los idiomas sin doblaje verificado
   * van deshabilitados con etiqueta «próximamente» en el idioma de la UI. */
  function languageOptions(kind, uiTag, story) {
    var subs = kind === "subtitles" ? subtitleAvailability(story) : null;
    return LANGUAGES.map(function (lang) {
      var available = kind === "audio"
        ? isAudioAvailable(lang.tag)
        : kind === "subtitles" ? subs[lang.tag] === true : true;
      var label = lang.name;
      if (kind === "audio" && lang.tag === DEFAULT_LANGUAGE)
        label += " (" + t(uiTag, "original") + ")";
      if (!available) label += " — " + t(uiTag, "coming_soon");
      return { tag: lang.tag, name: lang.name, label: label,
               available: available, disabled: !available };
    });
  }

  /* Resolución de preferencias: manual guardada > sugerencia del navegador
   * > es-419. Audio/subtítulos guardados pero no disponibles caen a
   * es-419 (nunca se expone un doblaje o subtítulo no verificado). */
  function resolvePrefs(stored, navigatorLanguages, options) {
    stored = stored || {};
    options = options || {};
    var suggested = detectLanguage(navigatorLanguages);
    var subsAvail = options.subtitleAvailability || subtitleAvailability(options.story);
    var manual = { ui: false, audio: false, subtitles: false };

    var uiLang = isSupported(stored.uiLang) ? stored.uiLang : suggested;
    manual.ui = isSupported(stored.uiLang);

    var audioLang = DEFAULT_LANGUAGE;
    if (isSupported(stored.audioLang) &&
        isAudioAvailable(stored.audioLang, options.audioAvailability)) {
      audioLang = stored.audioLang;
      manual.audio = true;
    }
    var subtitleLang;
    if (isSupported(stored.subtitleLang) && subsAvail[stored.subtitleLang]) {
      subtitleLang = stored.subtitleLang;
      manual.subtitles = true;
    } else if (subsAvail[suggested]) {
      subtitleLang = suggested;
    } else {
      subtitleLang = DEFAULT_LANGUAGE;
    }
    return {
      uiLang: uiLang, audioLang: audioLang, subtitleLang: subtitleLang,
      cc: stored.cc !== false, suggested: suggested, manual: manual
    };
  }
  /* Solo la selección manual se persiste; la sugerencia, no. */
  function serializePrefs(prefs) {
    var out = {
      volume: typeof prefs.volume === "number" ? prefs.volume : 1,
      muted: !!prefs.muted, cc: prefs.cc !== false
    };
    if (prefs.manual && prefs.manual.ui && isSupported(prefs.uiLang))
      out.uiLang = prefs.uiLang;
    if (prefs.manual && prefs.manual.audio && isAudioAvailable(prefs.audioLang))
      out.audioLang = prefs.audioLang;
    if (prefs.manual && prefs.manual.subtitles && isSupported(prefs.subtitleLang))
      out.subtitleLang = prefs.subtitleLang;
    return out;
  }
  function loadLanguagePrefs(storage, navigatorLanguages, story) {
    var stored = {};
    try { stored = JSON.parse(storage.getItem(PREFS_KEY) || "{}") || {}; }
    catch (e) { stored = {}; }
    return resolvePrefs(stored, navigatorLanguages, { story: story });
  }
  function saveLanguagePrefs(storage, prefs) {
    var current = {};
    try { current = JSON.parse(storage.getItem(PREFS_KEY) || "{}") || {}; }
    catch (e) { current = {}; }
    var merged = Object.assign({}, current, serializePrefs(prefs));
    /* Si dejó de ser manual/disponible, la clave vieja no debe resucitar. */
    ["uiLang", "audioLang", "subtitleLang"].forEach(function (k) {
      if (!(k in serializePrefs(prefs))) delete merged[k];
    });
    storage.setItem(PREFS_KEY, JSON.stringify(merged));
    return merged;
  }

  /* ---------- subtítulos quemados en los MP4 (sin re-renderizar) ----------
   * Los 67 MP4 llevan el diálogo en español QUEMADO en la imagen
   * (caja inferior: x 4,8–95,2 %, y 81,3–96,5 % del fotograma en el
   * peor caso de 3 líneas, medido sobre el render 540×960). El
   * reproductor pinta además los cues traducidos (mismo texto que los
   * WebVTT de subtitles/), así que sin esta política habría dos
   * subtítulos a la vez. Política, sin tocar los medios:
   *  - es-419 activado: manda el quemado; el reproductor NO pinta su
   *    cue encima (sería el mismo español duplicado) y no hay banda.
   *  - otro idioma activado: banda inferior opaca que cubre la zona
   *    quemada y el cue traducido se pinta dentro de la banda.
   *  - desactivados: la misma banda, sin cue: «desactivados» de verdad,
   *    no queda el español quemado a la vista.
   * La banda se mantiene durante todo el clip (unidad, consecuencia,
   * final y fotograma congelado de decisión) porque el reproductor no
   * conoce los tiempos de las 238 líneas quemadas, solo los 36 cues:
   * mostrarla solo durante el cue traducido dejaría ver el español
   * entre cue y cue. En idle/finished no hay clip que tapar. */
  var BURNED_SUBTITLE_LANG = "es-419";
  var BURNED_SUBTITLE_ZONE = {
    /* Zona quemada medida (% del fotograma) y banda que la cubre. */
    burnedTopPct: 81.3, burnedBottomPct: 96.5,
    burnedLeftPct: 4.8, burnedRightPct: 95.2,
    maskHeightPct: 21 /* banda: 79–100 %; opaca antes del 81,3 % */
  };
  function burnedSubtitlePolicy(cc, subtitleLang, phase) {
    var clipOnStage = phase === "unit" || phase === "consequence" ||
      phase === "ending" || phase === "decision";
    if (!clipOnStage)
      return { mode: "no-clip", maskBurned: false, paintCue: false };
    if (!cc)
      return { mode: "off-masked", maskBurned: true, paintCue: false };
    if (subtitleLang === BURNED_SUBTITLE_LANG)
      return { mode: "burned-es", maskBurned: false, paintCue: false };
    return { mode: "translated-masked", maskBurned: true,
             paintCue: phase !== "decision" };
  }

  var api = {
    DEFAULT_LANGUAGE: DEFAULT_LANGUAGE, PREFS_KEY: PREFS_KEY,
    BURNED_SUBTITLE_LANG: BURNED_SUBTITLE_LANG,
    BURNED_SUBTITLE_ZONE: BURNED_SUBTITLE_ZONE,
    burnedSubtitlePolicy: burnedSubtitlePolicy,
    LANGUAGES: LANGUAGES, TAGS: TAGS, AUDIO_AVAILABLE: AUDIO_AVAILABLE,
    STRINGS: STRINGS, EXPECTED_CUE_COUNTS: EXPECTED_CUE_COUNTS,
    isSupported: isSupported, languageName: languageName,
    normalizeTag: normalizeTag, detectLanguage: detectLanguage,
    t: t, decisionPrompt: decisionPrompt, optionLabel: optionLabel,
    unitTitle: unitTitle, endingText: endingText,
    cueText: cueText, speakerLabel: speakerLabel,
    isSubtitleComplete: isSubtitleComplete,
    subtitleAvailability: subtitleAvailability,
    isAudioAvailable: isAudioAvailable, languageOptions: languageOptions,
    resolvePrefs: resolvePrefs, serializePrefs: serializePrefs,
    loadLanguagePrefs: loadLanguagePrefs, saveLanguagePrefs: saveLanguagePrefs
  };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  global.ElUltimoViajeI18n = api;
})(typeof window !== "undefined" ? window : globalThis);
