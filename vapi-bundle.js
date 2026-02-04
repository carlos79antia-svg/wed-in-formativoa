
// vapi-bundle.js - Lazy Loading Version

class Vapi {
    constructor(apiToken) {
        this.apiToken = apiToken;
        this.baseUrl = "https://api.vapi.ai";
        this.call = null;
        this.started = false;
        this.eventListeners = {};
        console.log("[Vapi Bundle] Inicializado (Lazy Mode)");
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
        // Intentar cargar Daily desde múltiples fuentes si falla una
        const sources = [
            'https://unpkg.com/@daily-co/daily-js@0.58.0/dist/daily-iframe-esm.js',
            'https://esm.sh/@daily-co/daily-js@0.58.0'
        ];

        for (const src of sources) {
            try {
                console.log(`[Vapi Bundle] Intentando cargar motor de audio desde: ${src}`);
                const module = await import(src);
                return module.default || module;
            } catch (e) {
                console.warn(`[Vapi Bundle] Falló carga de ${src}:`, e);
            }
        }
        throw new Error("No se pudo cargar el motor de audio (Daily.co) desde ninguna fuente.");
    }

    async start(assistantId, assistantOverrides) {
        if (this.started) return;
        this.started = true;
        this.emit('call-start'); // Notificar UI inmediatamente

        try {
            // 1. Carga diferida de dependencias
            const DailyIframe = await this.loadDaily();

            // 2. Crear llamada en Backend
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

            if (!response.ok) throw new Error("Error en API Vapi: " + response.statusText);
            const data = await response.json();

            // 3. Conectar al Room
            this.call = DailyIframe.createCallObject({
                url: data.webCallUrl,
                audioSource: true,
                videoSource: false
            });

            this.call.on('joined-meeting', () => console.log("[Vapi] Conectado a la sala."));
            this.call.on('left-meeting', () => {
                this.emit('call-end');
                this.started = false;
            });
            this.call.on('error', (e) => this.emit('error', e));

            // Manejar mensajes del asistente
            this.call.on('app-message', (msg) => {
                try {
                    const data = JSON.parse(msg.data);
                    // Retransmitir eventos relevantes
                    this.emit('message', data);
                    if (data.role === 'assistant') this.emit('speech-start');
                } catch (e) { }
            });

            await this.call.join({ url: data.webCallUrl });

        } catch (error) {
            console.error("[Vapi Bundle] Error Crítico:", error);
            this.emit('error', error);
            this.started = false;
            alert(`Error de Conexión: ${error.message}`);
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

// Exportar globalmente inmediatamente
window.Vapi = Vapi;
console.log("[Vapi Bundle] window.Vapi definido y listo.");
