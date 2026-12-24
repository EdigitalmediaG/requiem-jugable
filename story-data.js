// Generado desde story.json (misma historia, para que index.html funcione también con file:// sin fetch).
// tests/story.test.js verifica que coincide exactamente con story.json.
window.STORY_DATA = {
  "schema_version": "1.0",
  "story_version": "1.0.0",
  "chapter_id": "REQUIEM_CH01_EL_ULTIMO_VIAJE",
  "title": "EL ÚLTIMO VIAJE",
  "source_graph": "paquete/MANIFIESTOS/07_STORY_GRAPH.json",
  "media_contract": {
    "base_path": "media/",
    "unit_duration_s": 60,
    "decision_times_s": [
      15,
      30,
      45
    ],
    "consequence_duration_s": 8,
    "ending_duration_s": 45,
    "unit_pattern": "media/V01.mp4 … media/V08.mp4",
    "unit_variant_pattern": "media/V06_TERMINAL.mp4, media/V06_INDUSTRIAL.mp4 (variantes de escenario de V06 según route_destination fijado en D12; bridge = media/V06.mp4)",
    "consequence_pattern": "media/D01_A.mp4 … (una por opción del grafo)",
    "ending_pattern": "media/END_A.mp4, media/END_B.mp4, media/END_C.mp4"
  },
  "numeric_effect_mode": "delta_then_clamp",
  "state_defaults": {
    "trust_rafa": 0,
    "trust_ines": 0,
    "has_key": true,
    "has_usb": true,
    "evidence_sent": false,
    "receiver_alert": 0,
    "money_status": "intact",
    "route_destination": "undecided",
    "nicolas_exposed": false
  },
  "state_clamps": {
    "trust_rafa": [
      -2,
      2
    ],
    "trust_ines": [
      -2,
      2
    ],
    "receiver_alert": [
      0,
      3
    ]
  },
  "units": [
    {
      "id": "V01",
      "scene_id": "V01_CAR_NIGHT",
      "title": "Interior del automóvil / noche",
      "src": "media/V01.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D01",
        "D02",
        "D03"
      ],
      "next": "V02",
      "subtitles": [
        {
          "start_s": 1,
          "end_s": 6,
          "speaker": "RAFA",
          "text": "No cuente el dinero otra vez."
        },
        {
          "start_s": 6,
          "end_s": 9,
          "speaker": "NICOLÁS",
          "text": "¿Por qué?"
        },
        {
          "start_s": 9,
          "end_s": 14,
          "speaker": "RAFA",
          "text": "Porque cada vez que lo cuenta, parece que tiene menos."
        },
        {
          "start_s": 16,
          "end_s": 20,
          "speaker": "NICOLÁS",
          "text": "Es que tengo menos."
        },
        {
          "start_s": 20,
          "end_s": 24,
          "speaker": "RAFA",
          "text": "Entonces deje de comprobarlo."
        },
        {
          "start_s": 31,
          "end_s": 36,
          "speaker": "",
          "text": "«NO LLEGUES AL PUENTE»"
        },
        {
          "start_s": 37,
          "end_s": 40,
          "speaker": "NICOLÁS",
          "text": "Cambie de ruta."
        },
        {
          "start_s": 40,
          "end_s": 43,
          "speaker": "RAFA",
          "text": "No tengo ruta."
        },
        {
          "start_s": 46,
          "end_s": 50,
          "speaker": "NICOLÁS",
          "text": "¿Entonces qué está siguiendo?"
        },
        {
          "start_s": 50,
          "end_s": 56,
          "speaker": "RAFA",
          "text": "Órdenes. Es más barato que pensar."
        }
      ]
    },
    {
      "id": "V02",
      "scene_id": "V02_CROSSING",
      "title": "Cruce / llamada",
      "src": "media/V02.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D04",
        "D05",
        "D06"
      ],
      "next": "V03",
      "subtitles": [
        {
          "start_s": 2,
          "end_s": 7,
          "speaker": "VOZ",
          "text": "Sigue por avenida central. No tomes el desvío."
        },
        {
          "start_s": 8,
          "end_s": 11,
          "speaker": "RAFA",
          "text": "Hay tráfico."
        },
        {
          "start_s": 12,
          "end_s": 16,
          "speaker": "VOZ",
          "text": "No hay tráfico a esta hora."
        },
        {
          "start_s": 17,
          "end_s": 22,
          "speaker": "RAFA",
          "text": "Entonces alguien está haciendo horas extra."
        },
        {
          "start_s": 46,
          "end_s": 54,
          "speaker": "",
          "text": "[Nicolás reconoce la voz de Inés]"
        }
      ]
    },
    {
      "id": "V03",
      "scene_id": "V03_STATION",
      "title": "Estación de servicio",
      "src": "media/V03.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D07",
        "D08",
        "D09"
      ],
      "next": "V04",
      "subtitles": [
        {
          "start_s": 16,
          "end_s": 19,
          "speaker": "RAFA",
          "text": "Dos minutos."
        },
        {
          "start_s": 20,
          "end_s": 23,
          "speaker": "NICOLÁS",
          "text": "¿Y si tardo tres?"
        },
        {
          "start_s": 24,
          "end_s": 29,
          "speaker": "RAFA",
          "text": "Entonces ya no son dos minutos."
        },
        {
          "start_s": 46,
          "end_s": 54,
          "speaker": "",
          "text": "«LA LLAVE NO ABRE UNA PUERTA»"
        }
      ]
    },
    {
      "id": "V04",
      "scene_id": "V04_KEY",
      "title": "La llave",
      "src": "media/V04.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D10",
        "D11",
        "D12"
      ],
      "next": "V05",
      "subtitles": [
        {
          "start_s": 16,
          "end_s": 20,
          "speaker": "RAFA",
          "text": "Eso no venía en el trato."
        },
        {
          "start_s": 21,
          "end_s": 24,
          "speaker": "NICOLÁS",
          "text": "¿Cuál trato?"
        },
        {
          "start_s": 25,
          "end_s": 29,
          "speaker": "RAFA",
          "text": "El que no me explicaron."
        },
        {
          "start_s": 46,
          "end_s": 57,
          "speaker": "INÉS (audio)",
          "text": "Si tienes la llave, no llegues al puente. Si llegas, no se la entregues."
        }
      ]
    },
    {
      "id": "V05",
      "scene_id": "V05_BLOCKADE",
      "title": "El bloqueo",
      "src": "media/V05.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D13",
        "D14",
        "D15"
      ],
      "next": "V06",
      "subtitles": [
        {
          "start_s": 16,
          "end_s": 22,
          "speaker": "RAFA",
          "text": "Si abre esa puerta, no la voy a poder cerrar por usted."
        },
        {
          "start_s": 31,
          "end_s": 35,
          "speaker": "NICOLÁS",
          "text": "¿Y si no la abro?"
        },
        {
          "start_s": 46,
          "end_s": 53,
          "speaker": "RAFA",
          "text": "Entonces veremos cuánto cuesta quedarse."
        }
      ]
    },
    {
      "id": "V06",
      "scene_id": "V06_DESTINATION",
      "title": "El destino",
      "src": "media/V06.mp4",
      "src_variants": {
        "bridge": "media/V06.mp4",
        "terminal": "media/V06_TERMINAL.mp4",
        "industrial": "media/V06_INDUSTRIAL.mp4"
      },
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D16",
        "D17",
        "D18"
      ],
      "next": "V07",
      "subtitles": [
        {
          "start_s": 16,
          "end_s": 21,
          "speaker": "INÉS",
          "text": "No es el dinero. Nunca fue el dinero."
        },
        {
          "start_s": 31,
          "end_s": 35,
          "speaker": "NICOLÁS",
          "text": "¿Entonces qué quieren?"
        },
        {
          "start_s": 46,
          "end_s": 57,
          "speaker": "INÉS",
          "text": "Que la llave desaparezca. Y que tú parezcas haberla tenido."
        }
      ]
    },
    {
      "id": "V07",
      "scene_id": "V07_CONFRONTATION",
      "title": "Confrontación",
      "src": "media/V07.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D19",
        "D20",
        "D21"
      ],
      "next": "V08",
      "subtitles": [
        {
          "start_s": 2,
          "end_s": 13,
          "speaker": "",
          "text": "[La llave abre una caja de custodia con registros de pagos y una grabación]"
        },
        {
          "start_s": 17,
          "end_s": 28,
          "speaker": "",
          "text": "[El dinero era un señuelo para identificar a quien transportaba la llave]"
        },
        {
          "start_s": 32,
          "end_s": 43,
          "speaker": "",
          "text": "[Rafa confiesa su deuda; no sabía que Nicolás sería el chivo expiatorio]"
        }
      ]
    },
    {
      "id": "V08",
      "scene_id": "V08_RESOLUTION",
      "title": "Resolución",
      "src": "media/V08.mp4",
      "duration_s": 60,
      "decision_times_s": [
        15,
        30,
        45
      ],
      "decisions": [
        "D22",
        "D23",
        "D24"
      ],
      "next": null,
      "subtitles": [
        {
          "start_s": 2,
          "end_s": 13,
          "speaker": "",
          "text": "[El estado acumulado determina el final]"
        }
      ]
    }
  ],
  "decisions": [
    {
      "id": "D01",
      "scene_id": "V01_CAR_NIGHT",
      "unit_id": "V01",
      "at_s": 15,
      "prompt": "¿Muestra Nicolás el mensaje?",
      "options": [
        {
          "id": "A",
          "label": "Mostrarlo a Rafa",
          "consequence_src": "media/D01_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1,
            "nicolas_exposed": true
          }
        },
        {
          "id": "B",
          "label": "Ocultarlo",
          "consequence_src": "media/D01_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 0
          }
        }
      ]
    },
    {
      "id": "D02",
      "scene_id": "V01_CAR_NIGHT",
      "unit_id": "V01",
      "at_s": 30,
      "prompt": "¿Pide detener el vehículo?",
      "options": [
        {
          "id": "A",
          "label": "Ahora",
          "consequence_src": "media/D02_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 1
          }
        },
        {
          "id": "B",
          "label": "En la próxima calle",
          "consequence_src": "media/D02_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1
          }
        },
        {
          "id": "C",
          "label": "No detenerse",
          "consequence_src": "media/D02_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 0
          }
        }
      ]
    },
    {
      "id": "D03",
      "scene_id": "V01_CAR_NIGHT",
      "unit_id": "V01",
      "at_s": 45,
      "prompt": "¿Qué hace con el sobre?",
      "options": [
        {
          "id": "A",
          "label": "Lo oculta",
          "consequence_src": "media/D03_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "money_status": "intact"
          }
        },
        {
          "id": "B",
          "label": "Lo deja visible",
          "consequence_src": "media/D03_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": true
          }
        }
      ]
    },
    {
      "id": "D04",
      "scene_id": "V02_CROSSING",
      "unit_id": "V02",
      "at_s": 15,
      "prompt": "¿Interrumpe la llamada?",
      "options": [
        {
          "id": "A",
          "label": "Sí",
          "consequence_src": "media/D04_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 1
          }
        },
        {
          "id": "B",
          "label": "No",
          "consequence_src": "media/D04_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1
          }
        }
      ]
    },
    {
      "id": "D05",
      "scene_id": "V02_CROSSING",
      "unit_id": "V02",
      "at_s": 30,
      "prompt": "¿Pregunta quién contrató a Rafa?",
      "options": [
        {
          "id": "A",
          "label": "Preguntar directamente",
          "consequence_src": "media/D05_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": -1
          }
        },
        {
          "id": "B",
          "label": "Inventar una historia",
          "consequence_src": "media/D05_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1
          }
        },
        {
          "id": "C",
          "label": "Guardar silencio",
          "consequence_src": "media/D05_C.mp4",
          "consequence_duration_s": 8,
          "effects": {}
        }
      ]
    },
    {
      "id": "D06",
      "scene_id": "V02_CROSSING",
      "unit_id": "V02",
      "at_s": 45,
      "prompt": "¿Envía su ubicación a Inés?",
      "options": [
        {
          "id": "A",
          "label": "Enviar",
          "consequence_src": "media/D06_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_ines": 1
          }
        },
        {
          "id": "B",
          "label": "No enviar",
          "consequence_src": "media/D06_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_ines": -1
          }
        }
      ]
    },
    {
      "id": "D07",
      "scene_id": "V03_STATION",
      "unit_id": "V03",
      "at_s": 15,
      "prompt": "¿Investiga el coche que los sigue?",
      "options": [
        {
          "id": "A",
          "label": "Acercarse",
          "consequence_src": "media/D07_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 1
          }
        },
        {
          "id": "B",
          "label": "Observar desde lejos",
          "consequence_src": "media/D07_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": false
          }
        },
        {
          "id": "C",
          "label": "Ignorarlo",
          "consequence_src": "media/D07_C.mp4",
          "consequence_duration_s": 8,
          "effects": {}
        }
      ]
    },
    {
      "id": "D08",
      "scene_id": "V03_STATION",
      "unit_id": "V03",
      "at_s": 30,
      "prompt": "¿Le cuenta a Rafa lo de la nota?",
      "options": [
        {
          "id": "A",
          "label": "Contárselo",
          "consequence_src": "media/D08_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1
          }
        },
        {
          "id": "B",
          "label": "Ocultarlo",
          "consequence_src": "media/D08_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": -1
          }
        }
      ]
    },
    {
      "id": "D09",
      "scene_id": "V03_STATION",
      "unit_id": "V03",
      "at_s": 45,
      "prompt": "¿Qué hace con la nota?",
      "options": [
        {
          "id": "A",
          "label": "Guardarla",
          "consequence_src": "media/D09_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": false
          }
        },
        {
          "id": "B",
          "label": "Destruirla",
          "consequence_src": "media/D09_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 0
          }
        }
      ]
    },
    {
      "id": "D10",
      "scene_id": "V04_KEY",
      "unit_id": "V04",
      "at_s": 15,
      "prompt": "¿Escucha el audio completo?",
      "options": [
        {
          "id": "A",
          "label": "Escucharlo",
          "consequence_src": "media/D10_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_ines": 1
          }
        },
        {
          "id": "B",
          "label": "Borrarlo",
          "consequence_src": "media/D10_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_ines": -1
          }
        }
      ]
    },
    {
      "id": "D11",
      "scene_id": "V04_KEY",
      "unit_id": "V04",
      "at_s": 30,
      "prompt": "¿Muestra la USB a Rafa?",
      "options": [
        {
          "id": "A",
          "label": "Mostrarla",
          "consequence_src": "media/D11_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 1
          }
        },
        {
          "id": "B",
          "label": "Ocultarla",
          "consequence_src": "media/D11_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": -1
          }
        }
      ]
    },
    {
      "id": "D12",
      "scene_id": "V04_KEY",
      "unit_id": "V04",
      "at_s": 45,
      "prompt": "¿Cambia el destino?",
      "options": [
        {
          "id": "A",
          "label": "Puente",
          "consequence_src": "media/D12_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "route_destination": "bridge"
          }
        },
        {
          "id": "B",
          "label": "Terminal",
          "consequence_src": "media/D12_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "route_destination": "terminal"
          }
        },
        {
          "id": "C",
          "label": "Zona industrial",
          "consequence_src": "media/D12_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "route_destination": "industrial"
          }
        }
      ]
    },
    {
      "id": "D13",
      "scene_id": "V05_BLOCKADE",
      "unit_id": "V05",
      "at_s": 15,
      "prompt": "¿Sale del auto?",
      "options": [
        {
          "id": "A",
          "label": "Salir",
          "consequence_src": "media/D13_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": true
          }
        },
        {
          "id": "B",
          "label": "Permanecer",
          "consequence_src": "media/D13_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 1
          }
        }
      ]
    },
    {
      "id": "D14",
      "scene_id": "V05_BLOCKADE",
      "unit_id": "V05",
      "at_s": 30,
      "prompt": "¿Entrega el sobre?",
      "options": [
        {
          "id": "A",
          "label": "Entregar",
          "consequence_src": "media/D14_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "money_status": "surrendered"
          }
        },
        {
          "id": "B",
          "label": "Fingir entrega",
          "consequence_src": "media/D14_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "money_status": "reduced"
          }
        },
        {
          "id": "C",
          "label": "Negarse",
          "consequence_src": "media/D14_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 2
          }
        }
      ]
    },
    {
      "id": "D15",
      "scene_id": "V05_BLOCKADE",
      "unit_id": "V05",
      "at_s": 45,
      "prompt": "¿Ayuda a Rafa?",
      "options": [
        {
          "id": "A",
          "label": "Ayudarlo",
          "consequence_src": "media/D15_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 2
          }
        },
        {
          "id": "B",
          "label": "Protegerse",
          "consequence_src": "media/D15_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": -1
          }
        }
      ]
    },
    {
      "id": "D16",
      "scene_id": "V06_DESTINATION",
      "unit_id": "V06",
      "at_s": 15,
      "prompt": "¿Se reúne con el receptor?",
      "options": [
        {
          "id": "A",
          "label": "Sí",
          "consequence_src": "media/D16_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 0
          }
        },
        {
          "id": "B",
          "label": "No",
          "consequence_src": "media/D16_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 2
          }
        }
      ]
    },
    {
      "id": "D17",
      "scene_id": "V06_DESTINATION",
      "unit_id": "V06",
      "at_s": 30,
      "prompt": "¿Entrega la llave?",
      "options": [
        {
          "id": "A",
          "label": "Entregar",
          "consequence_src": "media/D17_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": false
          }
        },
        {
          "id": "B",
          "label": "Ocultar",
          "consequence_src": "media/D17_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": true
          }
        },
        {
          "id": "C",
          "label": "Lanzarla lejos",
          "consequence_src": "media/D17_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": false,
            "receiver_alert": 2
          }
        }
      ]
    },
    {
      "id": "D18",
      "scene_id": "V06_DESTINATION",
      "unit_id": "V06",
      "at_s": 45,
      "prompt": "¿Revela que tiene la USB?",
      "options": [
        {
          "id": "A",
          "label": "Revelarlo",
          "consequence_src": "media/D18_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": true
          }
        },
        {
          "id": "B",
          "label": "Mentir",
          "consequence_src": "media/D18_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": false
          }
        }
      ]
    },
    {
      "id": "D19",
      "scene_id": "V07_CONFRONTATION",
      "unit_id": "V07",
      "at_s": 15,
      "prompt": "¿Confía en Rafa?",
      "options": [
        {
          "id": "A",
          "label": "Confiar",
          "consequence_src": "media/D19_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": 2
          }
        },
        {
          "id": "B",
          "label": "No confiar",
          "consequence_src": "media/D19_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "trust_rafa": -2
          }
        }
      ]
    },
    {
      "id": "D20",
      "scene_id": "V07_CONFRONTATION",
      "unit_id": "V07",
      "at_s": 30,
      "prompt": "¿Envía la evidencia a Inés?",
      "options": [
        {
          "id": "A",
          "label": "Enviar",
          "consequence_src": "media/D20_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": true,
            "trust_ines": 2
          }
        },
        {
          "id": "B",
          "label": "Guardar",
          "consequence_src": "media/D20_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": false
          }
        }
      ]
    },
    {
      "id": "D21",
      "scene_id": "V07_CONFRONTATION",
      "unit_id": "V07",
      "at_s": 45,
      "prompt": "¿Hace un trato?",
      "options": [
        {
          "id": "A",
          "label": "Negociar",
          "consequence_src": "media/D21_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "money_status": "surrendered"
          }
        },
        {
          "id": "B",
          "label": "Rechazar",
          "consequence_src": "media/D21_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "receiver_alert": 2
          }
        }
      ]
    },
    {
      "id": "D22",
      "scene_id": "V08_RESOLUTION",
      "unit_id": "V08",
      "at_s": 15,
      "prompt": "¿Qué hacer con la evidencia?",
      "options": [
        {
          "id": "A",
          "label": "Publicar",
          "consequence_src": "media/D22_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": true
          }
        },
        {
          "id": "B",
          "label": "Entregar",
          "consequence_src": "media/D22_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": false
          }
        },
        {
          "id": "C",
          "label": "Destruir",
          "consequence_src": "media/D22_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "evidence_sent": false,
            "has_usb": false
          }
        }
      ]
    },
    {
      "id": "D23",
      "scene_id": "V08_RESOLUTION",
      "unit_id": "V08",
      "at_s": 30,
      "prompt": "¿Quién conserva la llave?",
      "options": [
        {
          "id": "A",
          "label": "Nicolás",
          "consequence_src": "media/D23_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": true
          }
        },
        {
          "id": "B",
          "label": "Rafa",
          "consequence_src": "media/D23_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": false,
            "trust_rafa": 2
          }
        },
        {
          "id": "C",
          "label": "Inés",
          "consequence_src": "media/D23_C.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "has_key": false,
            "trust_ines": 2
          }
        }
      ]
    },
    {
      "id": "D24",
      "scene_id": "V08_RESOLUTION",
      "unit_id": "V08",
      "at_s": 45,
      "prompt": "¿Qué hace Nicolás?",
      "options": [
        {
          "id": "A",
          "label": "Esperar a la policía",
          "consequence_src": "media/D24_A.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": true
          }
        },
        {
          "id": "B",
          "label": "Marcharse",
          "consequence_src": "media/D24_B.mp4",
          "consequence_duration_s": 8,
          "effects": {
            "nicolas_exposed": false
          }
        }
      ]
    }
  ],
  "endings": [
    {
      "id": "ENDING_EL_TRATO",
      "code": "A",
      "title": "EL TRATO",
      "src": "media/END_A.mp4",
      "duration_s": 45,
      "summary": "Nicolás negocia su salida y Rafa queda libre, pero el receptor conserva poder. Al amanecer, un mensaje: «No fue un mal viaje. Fue una entrevista».",
      "subtitles": [
        {
          "start_s": 30,
          "end_s": 42,
          "speaker": "",
          "text": "«No fue un mal viaje. Fue una entrevista»"
        }
      ]
    },
    {
      "id": "ENDING_LA_PRUEBA",
      "code": "B",
      "title": "LA PRUEBA",
      "src": "media/END_B.mp4",
      "duration_s": 45,
      "summary": "La evidencia llega a Inés y a tres medios independientes; la operación queda expuesta y Rafa decide declarar.",
      "subtitles": [
        {
          "start_s": 30,
          "end_s": 43,
          "speaker": "NICOLÁS",
          "text": "Por primera vez, no sé cuánto me queda. Y eso está bien."
        }
      ]
    },
    {
      "id": "ENDING_EL_DESVIO",
      "code": "C",
      "title": "EL DESVÍO",
      "src": "media/END_C.mp4",
      "duration_s": 45,
      "summary": "Nicolás destruye la memoria y abandona la llave en otro lugar. Ambos sobreviven, pero la red no cae.",
      "subtitles": [
        {
          "start_s": 30,
          "end_s": 42,
          "speaker": "",
          "text": "«Ya sabemos cuál será tu próximo viaje»"
        }
      ]
    }
  ],
  "ending_rules": [
    {
      "ending_id": "ENDING_LA_PRUEBA",
      "priority": 1,
      "when": {
        "evidence_sent": true
      }
    },
    {
      "ending_id": "ENDING_EL_TRATO",
      "priority": 2,
      "when": {
        "money_status": "surrendered",
        "has_key": false
      }
    },
    {
      "ending_id": "ENDING_EL_DESVIO",
      "priority": 3,
      "when": {
        "default": true
      }
    }
  ]
};
