
// vapi-solid.js - V7 (Injection + Sync Config)

(function () {
    console.log("[Vapi Solid] Inicializando entorno v7 (Script Injection)...");

    const originalDate = Date;
    let timeOffset = 0;

    // [TimeMachine DESACTIVADO] El parche falló. Se usará la fecha real del sistema.

    // --- VAPI ENGINE ---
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
            if (this.eventListeners[event]) this.eventListeners[event].forEach(h => h(data));
        }

        async loadDaily() {
            // METODO DE INYECCIÓN (Más robusto para bundles locales)
            if (window.DailyIframe) return window.DailyIframe;

            console.log("[Vapi Solid] Inyectando script Daily...");

            return new Promise((resolve, reject) => {
                const script = document.createElement('script');
                script.src = 'daily-bundle.js';
                script.onload = () => {
                    if (window.DailyIframe) {
                        console.log("[Vapi Solid] Daily local cargado correctamente.");
                        resolve(window.DailyIframe);
                    } else if (window.Daily) {
                        // A veces el bundle exporta como 'Daily'
                        console.log("[Vapi Solid] Daily cargado como 'Daily'.");
                        resolve(window.Daily);
                    } else {
                        reject(new Error("El script cargó pero no se encontró window.DailyIframe"));
                    }
                };
                script.onerror = () => {
                    console.warn("[Vapi Solid] Falló local. Probando CDN...");
                    const cdnScript = document.createElement('script');
                    cdnScript.src = 'https://unpkg.com/@daily-co/daily-js@0.55.0/dist/daily-iframe-esm.js';
                    cdnScript.onload = () => resolve(window.DailyIframe);
                    cdnScript.onerror = () => reject(new Error("Falló carga de Daily (Local y CDN)"));
                    document.head.appendChild(cdnScript);
                };
                document.head.appendChild(script);
            });
        }

        async start(assistantId, overrides) {
            if (this.started) return;
            this.started = true;
            this.emit('call-start');

            try {
                // Check Mic
                await navigator.mediaDevices.getUserMedia({ audio: true });

                const DailyIframe = await this.loadDaily();

                // Clean existing calls
                // Si DailyIframe no tiene getCallInstance estático, manejamos el error
                try {
                    const existingCall = DailyIframe.getCallInstance ? DailyIframe.getCallInstance() : null;
                    if (existingCall) await existingCall.destroy();
                } catch (e) { console.warn("No se pudo limpiar llamadas previas", e); }

                // Web Call
                console.log("[Vapi Solid] Solicitando llamada...");
                const response = await fetch(`${this.baseUrl}/call/web`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${this.apiToken}`
                    },
                    body: JSON.stringify({ assistantId, assistantOverrides: overrides })
                });

                if (!response.ok) throw new Error(`API Error ${response.status}`);
                const data = await response.json();

                // Join
                this.call = DailyIframe.createCallObject({
                    url: data.webCallUrl,
                    audioSource: true,
                    videoSource: false,
                    dailyConfig: { avoidEval: true }
                });

                this.call.on('track-started', (e) => {
                    if (!e.participant.local && e.track.kind === 'audio') {
                        console.log("[Vapi Solid] Audio IN!");
                        const a = document.createElement('audio');
                        a.srcObject = new MediaStream([e.track]);
                        a.play().catch(e => console.error("Autoplay prevent:", e));
                        document.body.appendChild(a);
                    }
                });

                this.call.on('left-meeting', () => {
                    this.started = false;
                    this.emit('call-end');
                });

                this.call.on('error', (e) => {
                    console.error("Daily Error:", e);
                    const m = e.errorMsg || e.message || JSON.stringify(e);
                    if (m === 'null') return; // Ignore null errors

                    if (m.includes("Meeting has ended") && timeOffset === 0) {
                        alert("Error de Reloj: El Token Vapi (2025) expiró en tu PC (2026). El parche falló.");
                    } else {
                        // Solo mostrar alerta si no es un error de cierre normal
                        if (!m.includes("closed")) this.emit('error', { message: m });
                    }
                });

                await this.call.join({ url: data.webCallUrl });
                console.log("[Vapi Solid] Call Joined");

            } catch (err) {
                this.started = false;
                console.error(err);
                this.emit('error', { message: err.message });
                alert("Error Inicialización: " + err.message);
            }
        }

        stop() {
            if (this.call) {
                try {
                    this.call.leave();
                    this.call.destroy();
                } catch (e) { }
                this.call = null;
            }
            this.started = false;
            this.emit('call-end');
        }
    }

    window.Vapi = Vapi;
    console.log("[Vapi Solid] SDK Ready (V7 Injection).");

})();
