
/**
 * Vapi Expert SDK Loader v14 (Optimized for 2026)
 * Proporciona una conexión robusta y manejo de errores de bajo nivel.
 */
(function () {
    console.log("[Vapi Expert] Inicializando núcleo v14...");

    class Vapi {
        constructor(apiToken) {
            this.apiToken = apiToken;
            this.baseUrl = "https://api.vapi.ai";
            this.call = null;
            this.started = false;
            this.eventListeners = {};
        }

        on(event, handler) {
            if (!this.eventListeners[event]) this.eventListeners[event] = [];
            this.eventListeners[event].push(handler);
        }

        emit(event, data) {
            if (this.eventListeners[event]) {
                this.eventListeners[event].forEach(h => h(data));
            }
        }

        async getDailyIframe() {
            if (window.DailyIframe) return window.DailyIframe;

            console.log("[Vapi] Cargando motor de audio 'daily-bundle.js'...");
            try {
                await new Promise((resolve, reject) => {
                    const s = document.createElement('script');
                    s.src = 'daily-bundle.js';
                    s.onload = resolve;
                    s.onerror = reject;
                    document.head.appendChild(s);
                });
                if (window.DailyIframe) return window.DailyIframe;
            } catch (e) {
                console.error("[Vapi] Error cargando daily-bundle local.");
            }
            throw new Error("Motor de audio no disponible. Revisa daily-bundle.js");
        }

        async start(assistantId, overrides) {
            if (this.started) return;

            try {
                const DailyIframe = await this.getDailyIframe();

                // --- LIMPIEZA PROFUNDA: Matar cualquier instancia fantasma ---
                const existingCall = DailyIframe.getCallInstance();
                if (existingCall) {
                    console.log("[Vapi] Detectada instancia previa. Destruyendo para evitar duplicados...");
                    await existingCall.destroy();
                }
                // Borrar posibles iframes residuales de Daily
                document.querySelectorAll('iframe[data-daily-is-iframe="true"]').forEach(i => i.remove());

                this.started = true;
                this.emit('call-start');

                // 1. Verificar Micrófono
                await navigator.mediaDevices.getUserMedia({ audio: true });

                // 2. Obtener Token de llamada
                const res = await fetch(`${this.baseUrl}/call/web`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${this.apiToken}`
                    },
                    body: JSON.stringify({ assistantId, assistantOverrides: overrides })
                });

                if (!res.ok) {
                    const err = await res.json();
                    throw new Error(err.message || `Error API ${res.status}`);
                }

                const data = await res.json();

                this.call = DailyIframe.createCallObject({
                    url: data.webCallUrl,
                    audioSource: true,
                    videoSource: false,
                    dailyConfig: { avoidEval: true }
                });

                // --- PUENTE DE AUDIO FÍSICO ---
                let lauraSpeaker = document.getElementById('laura-speaker');
                if (!lauraSpeaker) {
                    lauraSpeaker = document.createElement('audio');
                    lauraSpeaker.id = 'laura-speaker';
                    lauraSpeaker.autoplay = true;
                    lauraSpeaker.style.display = 'none';
                    document.body.appendChild(lauraSpeaker);
                }

                this.call.on('track-started', (e) => {
                    if (e.participant.local || e.track.kind !== 'audio') return;
                    console.log("[Vapi] 🔊 ¡Voz de Laura detectada! Conectando al altavoz...");

                    const stream = new MediaStream([e.track]);
                    lauraSpeaker.srcObject = stream;

                    lauraSpeaker.play()
                        .then(() => console.log("[Vapi] Altavoz activo: Laura está hablando."))
                        .catch(err => {
                            console.warn("[Vapi] El navegador bloqueó el inicio automático. Intentando forzar...");
                            // Intento de rescate: reproducir al hacer cualquier clic
                            document.addEventListener('click', () => lauraSpeaker.play(), { once: true });
                        });
                });

                this.call.on('left-meeting', () => {
                    console.log("[Vapi] Laura se ha despedido.");
                    this.started = false;
                    this.emit('call-end');
                });

                this.call.on('error', (err) => {
                    console.error("[Vapi] Error de Daily en vivo:", err);
                    this.emit('error', { message: err.errorMsg || "Error en el motor de audio" });
                });

                await this.call.join();
                console.log("[Vapi] Unión a la llamada exitosa");

            } catch (error) {
                this.started = false;
                console.error("[Vapi Expert Failure]", error);
                const errorMessage = error instanceof Error ? error.message : (typeof error === 'string' ? error : "Fallo en la conexión segura");
                this.emit('error', { message: errorMessage });
            }
        }

        stop() {
            if (this.call) {
                this.call.leave();
                this.call.destroy();
                this.call = null;
            }
            this.started = false;
            this.emit('call-end');
        }
    }

    window.Vapi = Vapi;
    console.log("[Vapi Expert] Motor listo.");
})();
