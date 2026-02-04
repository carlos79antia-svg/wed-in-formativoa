
// vapi-final.js - Versión Definitiva (Clean & Diagnóstica)
// Sin parches experimentales que puedan romper el audio.

(function () {
    console.log("[Vapi Final] Inicializando...");

    // --- 1. DIAGNÓSTICO DE RELOJ (Visual) ---
    function checkClock() {
        const year = new Date().getFullYear();
        if (year > 2025 || year < 2024) {
            console.error("HORA INCORRECTA DETECTADA:", new Date());

            // Crear Banner de Error Persistente
            const banner = document.createElement('div');
            banner.style.cssText = `
                position: fixed; top: 0; left: 0; width: 100%; height: 100px;
                background: #ef4444; color: white; z-index: 99999;
                display: flex; align-items: center; justify-content: center;
                font-family: sans-serif; font-weight: bold; text-align: center;
                box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            `;
            banner.innerHTML = `
                <div style="font-size: 24px;">⚠️ ERROR DE FECHA DETECTADO (${year})</div>
                <div style="font-size: 16px; margin-top: 5px;">
                    Tu computador dice que estamos en <b>${year}</b>.<br>
                    La seguridad de Laura RECHAZA la conexión por este error.<br>
                    👉 <u>Por favor ajusta la fecha y hora de Windows ahora mismo.</u>
                </div>
            `;
            document.body.prepend(banner);
            return false;
        }
        return true;
    }

    // Ejecutar chequeo al cargar
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', checkClock);
    } else {
        checkClock();
    }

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

        async loadDaily() {
            // Usando vía ESM desde unpkg para máxima compatibilidad
            const src = 'https://unpkg.com/@daily-co/daily-js@0.55.0/dist/daily-iframe-esm.js';
            try {
                const module = await import(src);
                return module.default || module;
            } catch (e) {
                console.error("Error cargando Daily:", e);
                // Fallback a versión más nueva si la vieja falla
                const fallback = 'https://unpkg.com/@daily-co/daily-js@0.59.0/dist/daily-iframe-esm.js';
                const m2 = await import(fallback);
                return m2.default || m2;
            }
        }

        async start(assistantId, assistantOverrides) {
            // Chequeo de última hora
            if (!checkClock()) {
                alert("❌ NO SE PUEDE CONECTAR: Fecha incorrecta en el PC.");
                return;
            }

            if (this.started) return;
            this.started = true;
            this.emit('call-start');

            try {
                // Micrófono
                await navigator.mediaDevices.getUserMedia({ audio: true });

                const DailyIframe = await this.loadDaily();

                // Limpieza Call anterior
                const existingCall = DailyIframe.getCallInstance();
                if (existingCall) await existingCall.destroy();
                document.querySelectorAll('iframe[data-daily-is-iframe="true"]').forEach(i => i.remove());

                // Obtener URL de Sala (API Vapi)
                console.log("[Vapi] Token...");
                const response = await fetch(`${this.baseUrl}/call/web`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${this.apiToken}`
                    },
                    body: JSON.stringify({
                        assistantId: assistantId,
                        assistantOverrides: assistantOverrides
                    })
                });

                if (!response.ok) throw new Error("Error conectando servidor Vapi");
                const data = await response.json();

                // Unirse a Daily
                console.log("[Vapi] Uniendo...");
                this.call = DailyIframe.createCallObject({
                    url: data.webCallUrl,
                    audioSource: true,
                    videoSource: false,
                    subscribeToTracksAutomatically: true,
                    dailyConfig: { avoidEval: true }
                });

                // Reproductor de Audio
                this.call.on('track-started', (e) => {
                    if (e.participant.local) return;
                    if (e.track.kind === 'audio') {
                        console.log("[Vapi] Audio in!");
                        const audio = new Audio();
                        audio.srcObject = new MediaStream([e.track]);
                        audio.play().catch(console.error);
                    }
                });

                this.call.on('left-meeting', () => {
                    this.started = false;
                    this.emit('call-end');
                });

                this.call.on('error', (e) => {
                    console.error("Daily Error:", e);
                    const m = e.errorMsg || e.message || "";
                    if (m.includes("Meeting has ended")) {
                        // Forzar el banner de error si pasa esto
                        const year = new Date().getFullYear();
                        if (year > 2025) checkClock();
                        else alert("Reunión finalizada por el servidor. Reintentando...");
                    } else {
                        alert("Error Audio: " + m);
                    }
                });

                this.call.on('app-message', (e) => {
                    try { this.emit('message', JSON.parse(e.data)); } catch (x) { }
                });

                await this.call.join({ url: data.webCallUrl });

            } catch (error) {
                console.error("[Vapi] Crash:", error);
                this.started = false;
                this.emit('error', { error: { msg: error.message } });
                alert("Error: " + error.message);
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
    console.log("[Vapi Final] Listo.");

})();
