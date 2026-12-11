/* ==========================================================================
   ReparaFácil IA — Lógica Interactiva, Principios HCI y Simulaciones IA (v2)
   ========================================================================== */

const WORKSHOPS_DATA = [
  {
    id: "taller-centro",
    name: "Taller Central Express",
    address: "Av. Principal 420, Zona Centro (a 0.8 km)",
    description: "Especialistas en cambio rápido de pantallas, baterías y carcasas con entrega el mismo día.",
    aspects: ["pantalla", "bateria", "carcasa"],
    aspectLabels: {
      pantalla: "Pantalla o cristal",
      bateria: "Batería y carga",
      carcasa: "Carcasa y soporte"
    },
    schedule: "Abierto hasta las 20:00",
    mapPos: { top: "34%", left: "32%" },
    aiTip: "Taller Central Express está a solo 800 metros al noroeste de tu ubicación y tiene stock inmediato de pantallas y baterías."
  },
  {
    id: "taller-norte",
    name: "TecnoSede Norte Pro",
    address: "Calle Los Robles 115, Sector Norte (a 1.4 km)",
    description: "Laboratorio equipado para diagnóstico de placas electrónicas, sensores y baterías de alta capacidad.",
    aspects: ["placa", "bateria", "pantalla"],
    aspectLabels: {
      placa: "Placa y sensores",
      bateria: "Batería y carga",
      pantalla: "Pantalla o cristal"
    },
    schedule: "Abierto hasta las 19:30",
    mapPos: { top: "26%", left: "68%" },
    aiTip: "TecnoSede Norte Pro es la sede con mayor afinidad para fallas de placa electrónica y sensores delicados."
  },
  {
    id: "taller-sur",
    name: "Mecánica & Soporte Sur",
    address: "Boulevard del Sur 890 (a 2.1 km)",
    description: "Reparación integral de motores compactos, piezas mecánicas, bisagras y estructuras reforzadas.",
    aspects: ["motor", "carcasa"],
    aspectLabels: {
      motor: "Motor y mecánica",
      carcasa: "Carcasa y soporte"
    },
    schedule: "Abierto hasta las 18:30",
    mapPos: { top: "74%", left: "62%" },
    aiTip: "Mecánica & Soporte Sur cuenta con banco de pruebas para motores y repuestos estructurales."
  },
  {
    id: "taller-oeste",
    name: "Sede Integral Oeste 24/7",
    address: "Av. Las Palmas 305, Oeste (a 1.7 km)",
    description: "Atención completa para fallas eléctricas, placas, motores pequeños y reemplazo de pantallas.",
    aspects: ["pantalla", "bateria", "motor", "placa", "carcasa"],
    aspectLabels: {
      pantalla: "Pantalla o cristal",
      bateria: "Batería y carga",
      motor: "Motor y mecánica",
      placa: "Placa y sensores",
      carcasa: "Carcasa y soporte"
    },
    schedule: "Atención continua hoy",
    mapPos: { top: "68%", left: "26%" },
    aiTip: "Sede Integral Oeste cubre los 5 tipos de repuestos y tiene disponibilidad inmediata si buscas resolver todo en un solo lugar."
  }
];

/* --------------------------------------------------------------------------
   UTILIDAD: Notificaciones Temporales (Toast) para objetos afectados
   -------------------------------------------------------------------------- */
function showTemporaryToast(title, message, duration = 4500) {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = "toast-alert";
  toast.innerHTML = `
    <div class="toast-icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
        <line x1="12" y1="9" x2="12" y2="13"/>
        <line x1="12" y1="17" x2="12.01" y2="17"/>
      </svg>
    </div>
    <div class="toast-body">
      <h4>${title}</h4>
      <p>${message}</p>
    </div>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hiding");
    toast.addEventListener("animationend", () => toast.remove());
  }, duration);
}

/* --------------------------------------------------------------------------
   INICIALIZACIÓN SEGÚN PANTALLA
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  if (page === "pantalla1") {
    initPantalla1();
  } else if (page === "pantalla2") {
    initPantalla2();
  }
});

/* ==========================================================================
   LÓGICA PANTALLA 1: Talleres, Filtrado a la Izquierda, Resultados Debajo, Minimapa + Guía IA
   ========================================================================== */
function initPantalla1() {
  const grid = document.getElementById("workshopsGrid");
  const countBadge = document.getElementById("resultsCountBadge");
  const subtitle = document.getElementById("resultsSubtitle");
  const searchInput = document.getElementById("searchWorkshopInput");
  const btnApply = document.getElementById("btnApplyFilter");
  const btnReset = document.getElementById("btnResetFilter");
  const errorBanner = document.getElementById("filterErrorBanner");
  const checkboxes = Array.from(document.querySelectorAll('input[name="aspect"]'));

  setTimeout(() => {
    showTemporaryToast(
      "Objeto afectado detectado",
      "Módulo de batería y pantalla con desgaste detectado. Hay 3 sedes cercanas con repuestos listos."
    );
  }, 600);

  const btnNotify = document.getElementById("btnNotify");
  const btnProfile = document.getElementById("btnProfile");
  const btnSettings = document.getElementById("btnSettings");
  const popover = document.getElementById("headerPopover");

  btnNotify?.addEventListener("click", () => {
    popover.classList.remove("open");
    showTemporaryToast(
      "Alerta de repuesto reservado",
      "Tu solicitud de revisión para batería y carcasa tiene prioridad en Taller Central Express."
    );
  });

  btnProfile?.addEventListener("click", () => {
    togglePopover(
      popover,
      "Perfil de Usuario",
      "Usuario: Camila Mendoza · 2 objetos registrados en seguimiento de garantía."
    );
  });

  btnSettings?.addEventListener("click", () => {
    togglePopover(
      popover,
      "Configuración Rápida",
      "Radio de búsqueda: 5 km · Alertas visuales activadas · Simulación IA habilitada."
    );
  });

  document.addEventListener("click", (e) => {
    if (
      popover &&
      popover.classList.contains("open") &&
      !popover.contains(e.target) &&
      !btnProfile.contains(e.target) &&
      !btnSettings.contains(e.target)
    ) {
      popover.classList.remove("open");
    }
  });

  function renderWorkshops(selectedAspects = [], queryText = "") {
    grid.innerHTML = "";
    const normalizedQuery = queryText.trim().toLowerCase();

    const evaluated = WORKSHOPS_DATA.map((w) => {
      let affinity = 100;
      let matchedCount = 0;

      if (selectedAspects.length > 0) {
        matchedCount = selectedAspects.filter((a) => w.aspects.includes(a)).length;
        affinity = Math.round((matchedCount / selectedAspects.length) * 100);
      }

      return { ...w, affinity, matchedCount };
    }).filter((w) => {
      const matchesText =
        !normalizedQuery ||
        w.name.toLowerCase().includes(normalizedQuery) ||
        w.address.toLowerCase().includes(normalizedQuery);
      const matchesAspect = selectedAspects.length === 0 || w.matchedCount > 0;
      return matchesText && matchesAspect;
    });

    evaluated.sort((a, b) => b.affinity - a.affinity);

    countBadge.textContent = `${evaluated.length} ${evaluated.length === 1 ? "sede encontrada" : "sedes activas"}`;

    if (evaluated.length === 0) {
      grid.innerHTML = `
        <div class="workshop-card" style="grid-column: 1 / -1;">
          <h3 class="workshop-title">No encontramos talleres con esa combinación exacta</h3>
          <p class="workshop-desc">Presiona <strong>"Rehacer selección"</strong> arriba para limpiar los filtros y volver a ver todas las sedes.</p>
        </div>
      `;
      return;
    }

    evaluated.forEach((w) => {
      const tagsHtml = w.aspects
        .map((asp) => {
          const isMatched = selectedAspects.includes(asp);
          return `<span class="part-tag ${isMatched ? "matched" : ""}">${w.aspectLabels[asp]}</span>`;
        })
        .join("");

      const card = document.createElement("article");
      card.className = "workshop-card";
      card.innerHTML = `
        <div>
          <div class="workshop-card-top">
            <div>
              <h3 class="workshop-title">${w.name}</h3>
              <p class="workshop-address">📍 ${w.address}</p>
            </div>
            <span class="affinity-badge">Afinidad ${w.affinity}%</span>
          </div>
          <div class="affinity-bar-wrap" aria-hidden="true">
            <div class="affinity-bar-fill" style="width: ${w.affinity}%;"></div>
          </div>
        </div>

        <p class="workshop-desc">${w.description}</p>

        <div class="tags-row">${tagsHtml}</div>

        <div class="workshop-footer">
          <span class="schedule-text">● ${w.schedule}</span>
          <button type="button" class="btn-select-sede" data-sede="${w.name}">
            Ver en minimapa
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    document.querySelectorAll(".btn-select-sede").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sedeName = btn.dataset.sede;
        const found = WORKSHOPS_DATA.find((item) => item.name === sedeName);
        openMinimapWithGuide(found);
      });
    });
  }

  checkboxes.forEach((cb) => {
    cb.addEventListener("change", () => {
      if (checkboxes.some((item) => item.checked)) {
        errorBanner.classList.remove("visible");
      }
    });
  });

  btnApply.addEventListener("click", () => {
    const selected = checkboxes.filter((cb) => cb.checked).map((cb) => cb.value);

    if (selected.length === 0) {
      errorBanner.classList.add("visible");
      showTemporaryToast(
        "Selección requerida",
        "Debes marcar al menos un aspecto del objeto para filtrar talleres."
      );
      return;
    }

    errorBanner.classList.remove("visible");
    subtitle.textContent = `Resultados filtrados según ${selected.length} ${
      selected.length === 1 ? "aspecto seleccionado" : "aspectos seleccionados"
    } de tu objeto.`;
    renderWorkshops(selected, searchInput.value);
    showTemporaryToast(
      "Afinidad actualizada",
      "Se ordenaron los talleres según compatibilidad con tus repuestos."
    );
  });

  btnReset.addEventListener("click", () => {
    checkboxes.forEach((cb) => (cb.checked = false));
    searchInput.value = "";
    errorBanner.classList.remove("visible");
    subtitle.textContent =
      "Mostrando todas las sedes disponibles. Filtra arriba a la izquierda para calcular la afinidad exacta.";
    renderWorkshops([], "");
    showTemporaryToast(
      "Filtros restablecidos",
      "Se ha limpiado tu selección anterior. Puedes elegir nuevos aspectos."
    );
  });

  renderWorkshops([], "");

  // MINIMAPA Y GUÍA IA EN ESQUINA INFERIOR IZQUIERDA
  const btnToggleMinimap = document.getElementById("btnToggleMinimap");
  const minimapBtnLabel = document.getElementById("minimapBtnLabel");
  const minimapAiStack = document.getElementById("minimapAiStack");
  const minimapCanvas = document.getElementById("minimapCanvas");
  const aiMapGuideText = document.getElementById("aiMapGuideText");

  WORKSHOPS_DATA.forEach((w) => {
    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = "map-pin";
    pin.style.top = w.mapPos.top;
    pin.style.left = w.mapPos.left;
    pin.textContent = w.name.split(" ")[0] + " " + (w.name.split(" ")[1] || "");
    pin.title = w.name;

    pin.addEventListener("click", () => {
      document.querySelectorAll(".map-pin").forEach((p) => p.classList.remove("selected"));
      pin.classList.add("selected");
      aiMapGuideText.textContent = `${w.name}: ${w.aiTip}`;
    });

    minimapCanvas.appendChild(pin);
  });

  function openMinimapWithGuide(workshopObj = null) {
    minimapAiStack.classList.add("open");
    btnToggleMinimap.setAttribute("aria-expanded", "true");
    minimapBtnLabel.textContent = "Ocultar Minimapa y Guía IA";

    if (workshopObj) {
      aiMapGuideText.textContent = `${workshopObj.name}: ${workshopObj.aiTip}`;
      document.querySelectorAll(".map-pin").forEach((p) => {
        p.classList.toggle("selected", p.title === workshopObj.name);
      });
    }
  }

  btnToggleMinimap.addEventListener("click", () => {
    const isOpen = minimapAiStack.classList.toggle("open");
    btnToggleMinimap.setAttribute("aria-expanded", String(isOpen));
    minimapBtnLabel.textContent = isOpen
      ? "Ocultar Minimapa y Guía IA"
      : "Activar Minimapa y Guía IA";
  });
}

function togglePopover(popover, title, text) {
  const isSame = popover.dataset.current === title && popover.classList.contains("open");
  if (isSame) {
    popover.classList.remove("open");
    return;
  }
  popover.dataset.current = title;
  popover.innerHTML = `<h4>${title}</h4><p>${text}</p>`;
  popover.classList.add("open");
}

/* ==========================================================================
   LÓGICA PANTALLA 2: Íconos inferiores derechos que despliegan el flotante
   ========================================================================== */
function initPantalla2() {
  const voicePanel = document.getElementById("voiceFloatingPanel");
  const chatbotPanel = document.getElementById("chatbotFloatingPanel");

  const btnOpenVoice = document.getElementById("btnOpenVoice");
  const btnOpenChatbot = document.getElementById("btnOpenChatbot");
  const btnCardVoice = document.getElementById("btnCardVoice");
  const btnCardChat = document.getElementById("btnCardChat");
  const btnNotifyP2 = document.getElementById("btnNotifyP2");

  const btnStopAndCloseVoice = document.getElementById("btnStopAndCloseVoice");
  const btnPauseAudioOnly = document.getElementById("btnPauseAudioOnly");
  const btnCloseChatbot = document.getElementById("btnCloseChatbot");

  const voiceWaves = document.getElementById("voiceWaves");
  const voiceStatusLabel = document.getElementById("voiceStatusLabel");
  const voiceTranscript = document.getElementById("voiceTranscript");

  let audioCtx = null;
  let speechTimer = null;

  btnNotifyP2?.addEventListener("click", () => {
    showTemporaryToast(
      "Seguridad de datos activa",
      "Tus diagnósticos y consultas están cifrados en esta sesión."
    );
  });

  const VOICE_SCRIPTS = {
    privacidad:
      "Tu privacidad es prioridad: antes de iniciar cualquier reparación, el taller activa el Modo Mantenimiento. Así los técnicos prueban el repuesto sin acceder a tus fotos, mensajes ni cuentas personales.",
    repuestos:
      "Cada repuesto cuenta con un sello de trazabilidad. Recibirás una alerta visual en pantalla confirmando que la pieza instalada es nueva, compatible y tiene garantía escrita.",
    diagnostico:
      "Al llegar a la sede elegida, realizamos una revisión externa de 10 minutos frente a ti para confirmar el estado del objeto y darte un tiempo exacto de entrega."
  };

  function playSoftTone() {
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, audioCtx.currentTime + 0.18);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.22);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.23);
    } catch (_) {}
  }

  function stopVoiceSimulation(resetText = false) {
    clearTimeout(speechTimer);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    voiceWaves.classList.remove("speaking");
    voiceStatusLabel.textContent = "Audio detenido";
    if (resetText) {
      voiceTranscript.textContent =
        "Hola, soy tu guía de voz. Elige un tema abajo para escuchar cómo cuidamos tu objeto y su privacidad en el taller.";
      voiceStatusLabel.textContent = "Asistente listo para hablar";
    }
  }

  function startVoiceTopic(topicKey) {
    stopVoiceSimulation(false);
    const text = VOICE_SCRIPTS[topicKey];
    if (!text) return;

    playSoftTone();
    voiceWaves.classList.add("speaking");
    voiceStatusLabel.textContent = "Hablando (Simulación IA)...";
    voiceTranscript.textContent = text;

    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";
      utterance.rate = 1.02;
      utterance.onend = () => {
        voiceWaves.classList.remove("speaking");
        voiceStatusLabel.textContent = "Explicación finalizada";
      };
      window.speechSynthesis.speak(utterance);
    } else {
      speechTimer = setTimeout(() => {
        voiceWaves.classList.remove("speaking");
        voiceStatusLabel.textContent = "Explicación finalizada";
      }, 5000);
    }
  }

  // Al presionar el ícono de Voz IA, cierra el chatbot si estaba abierto y despliega el flotante de Voz
  function openVoicePanel() {
    chatbotPanel.classList.remove("open");
    btnOpenChatbot.classList.remove("active-service");

    voicePanel.classList.add("open");
    btnOpenVoice.classList.add("active-service");
    playSoftTone();
  }

  // Control y salida inmediata del usuario: detener audio y cerrar panel
  btnStopAndCloseVoice.addEventListener("click", () => {
    stopVoiceSimulation(true);
    voicePanel.classList.remove("open");
    btnOpenVoice.classList.remove("active-service");
    showTemporaryToast(
      "Asesoría por voz cerrada",
      "El audio se detuvo inmediatamente."
    );
  });

  btnPauseAudioOnly.addEventListener("click", () => {
    stopVoiceSimulation(false);
  });

  btnOpenVoice.addEventListener("click", () => {
    if (voicePanel.classList.contains("open")) {
      stopVoiceSimulation(true);
      voicePanel.classList.remove("open");
      btnOpenVoice.classList.remove("active-service");
    } else {
      openVoicePanel();
    }
  });
  btnCardVoice.addEventListener("click", openVoicePanel);

  document.querySelectorAll(".voice-prompt-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      startVoiceTopic(btn.dataset.topic);
    });
  });

  /* ------------------------------------------------------------------------
     CHATBOT DE IA (Se despliega al presionar su ícono inferior derecho)
     ------------------------------------------------------------------------ */
  const chatMessages = document.getElementById("chatMessages");
  const chatForm = document.getElementById("chatInputForm");
  const chatInput = document.getElementById("chatTextInput");

  function openChatbotPanel() {
    stopVoiceSimulation(true);
    voicePanel.classList.remove("open");
    btnOpenVoice.classList.remove("active-service");

    chatbotPanel.classList.add("open");
    btnOpenChatbot.classList.add("active-service");
    chatInput.focus();
  }

  btnOpenChatbot.addEventListener("click", () => {
    if (chatbotPanel.classList.contains("open")) {
      chatbotPanel.classList.remove("open");
      btnOpenChatbot.classList.remove("active-service");
    } else {
      openChatbotPanel();
    }
  });
  btnCardChat.addEventListener("click", openChatbotPanel);

  btnCloseChatbot.addEventListener("click", () => {
    chatbotPanel.classList.remove("open");
    btnOpenChatbot.classList.remove("active-service");
  });

  function appendChatMessage(sender, htmlText) {
    const bubble = document.createElement("div");
    bubble.className = `chat-bubble ${sender}`;
    bubble.innerHTML = htmlText;
    chatMessages.appendChild(bubble);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function generateBotReply(userMsg) {
    const q = userMsg.toLowerCase();

    if (q.includes("pantalla") || q.includes("cristal")) {
      return "Para cambio de <strong>pantalla o cristal</strong>, te recomiendo <strong>Taller Central Express</strong> (a 0.8 km). Tienen repuestos disponibles hoy y el cambio tarda aproximadamente 90 minutos.";
    }
    if (q.includes("bateria") || q.includes("batería") || q.includes("carga")) {
      return "El reemplazo de <strong>batería</strong> toma entre 45 y 60 minutos en <strong>Taller Central Express</strong> o <strong>TecnoSede Norte Pro</strong>. Incluye prueba de carga segura antes de entregártelo.";
    }
    if (q.includes("garantia") || q.includes("garantía")) {
      return "Todas las reparaciones y repuestos instalados cuentan con <strong>6 meses de garantía directa</strong> en cualquiera de nuestras 4 sedes.";
    }
    if (q.includes("privacidad") || q.includes("datos") || q.includes("seguridad")) {
      return "Tu información está protegida: trabajamos con <strong>Modo Mantenimiento</strong> para que nadie pueda abrir tus archivos personales mientras revisan el equipo.";
    }
    if (q.includes("motor") || q.includes("carcasa") || q.includes("placa")) {
      return "Para piezas internas como <strong>motores o placas</strong>, las sedes con mayor afinidad son <strong>TecnoSede Norte Pro</strong> y <strong>Mecánica & Soporte Sur</strong>. Puedes ver su ubicación exacta en la Pantalla 1.";
    }
    return "Entendido. Nuestros talleres trabajan con diagnóstico rápido sin costo inicial. Si quieres ver qué sede tiene mayor afinidad con tu objeto, puedes filtrarlo en la pestaña <strong>1. Talleres y Mapa</strong>.";
  }

  function handleUserChatSubmit(text) {
    const cleanText = text.trim();
    if (!cleanText) return;

    appendChatMessage("user", cleanText);

    setTimeout(() => {
      const reply = generateBotReply(cleanText);
      appendChatMessage("bot", reply);
    }, 350);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserChatSubmit(chatInput.value);
    chatInput.value = "";
  });

  document.querySelectorAll(".quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      handleUserChatSubmit(chip.dataset.msg);
    });
  });
}
