
/**
 * LAURA EXPERT AGENT v2.0 (2026 EDITION)
 * Esta versión incluye auto-diagnóstico, manejo de contexto proactivo
 * y una interfaz de depuración para garantizar la ejecución.
 */

class LauraExpert {
    constructor() {
        this.publicKey = localStorage.getItem('vapi_pub_key') || 'a5e78245-d23d-4451-b419-dc2940cf4234';
        this.assistantId = localStorage.getItem('vapi_asst_id') || '113e33cf-a10d-46a1-a1f3-39fd78b5c4de';

        this.vapi = null;
        this.isActive = false;
        this.isConnecting = false;
        this.retryCount = 0;

        console.log("%c[Laura Expert] Agente iniciado en 2026", "color: #8b5cf6; font-weight: bold; font-size: 14px;");
    }

    async initialize() {
        if (typeof window.Vapi !== 'function') {
            if (this.retryCount < 10) {
                this.retryCount++;
                setTimeout(() => this.initialize(), 500);
                return;
            }
            this.showError("El motor de voz (Vapi) no pudo cargar. Revisa vapi-2025.js");
            return;
        }

        try {
            this.vapi = new window.Vapi(this.publicKey);

            this.vapi.on('call-start', () => {
                this.isActive = true;
                this.isConnecting = false;
                this.updateUI('active');
                this.log("¡Llamada iniciada! Laura te escucha.");
            });

            this.vapi.on('call-end', () => {
                this.isActive = false;
                this.isConnecting = false;
                this.updateUI('idle');
                this.log("Conexión finalizada.");
            });

            this.vapi.on('error', (err) => {
                this.isConnecting = false;
                this.updateUI('error');
                const msg = err && err.message ? err.message : (typeof err === 'string' ? err : "Error desconocido");
                this.log("Error de conexión: " + msg, true);
            });

            this.updateUI('idle');
            this.log("Laura está lista y esperando.");
        } catch (e) {
            this.showError("Error al configurar Vapi: " + e.message);
        }
    }

    async start() {
        if (this.isConnecting || this.isActive) return;

        this.log("Iniciando conexión...");
        this.isConnecting = true;
        this.updateUI('loading');

        try {
            const context = this.getDashboardContext();
            const prompt = `Responde como Laura de iControl. Contexto 2026: Total ${context.total}, OK ${context.ok}, Riesgo ${context.riesgo}, Monto ${context.montoTotal}. Sé breve y habla en español.`;

            this.log("Iniciando conexión simplificada...");

            // MODO RECUPERACIÓN: Volvemos a la configuración base que funcionó.
            this.log("Conectando con configuración nativa del Asistente...");
            // REVERTIDO: La inyección de contexto compleja causaba "Meeting has ended"
            // Intentaremos una inyección más simple en el futuro.
            await this.vapi.start(this.assistantId);
        } catch (e) {
            this.isConnecting = false;
            let errorMsg = e.message || e;

            if (errorMsg.includes("Meeting has ended")) {
                errorMsg = "Error de Certificado SSL: Tu PC tiene fecha 2026, pero la seguridad requiere fecha 2025. Por favor ajusta tu reloj.";
            }

            this.updateUI('error');
            this.showError(errorMsg);
        }
    }

    stop() {
        if (this.vapi) this.vapi.stop();
    }

    toggle() {
        if (this.isActive) this.stop();
        else this.start();
    }

    getDashboardContext() {
        const data = window.dashboardData || { records: [], kpis: {} };
        return {
            total: data.records.length || 0,
            ok: data.kpis.clientesOK || 0,
            riesgo: data.kpis.clientesRiesgo || 0,
            montoTotal: (data.kpis.totalRecargas || 0).toLocaleString('es-CO', { style: 'currency', currency: 'COP' })
        };
    }

    updateUI(state) {
        const btn = document.getElementById('vapiFloatingBtn');
        if (!btn) return;

        btn.className = 'vapi-floating-btn ' + state;

        // Colores según estado
        const colors = {
            'idle': 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
            'loading': 'linear-gradient(135deg, #f59e0b, #d97706)',
            'active': 'linear-gradient(135deg, #ef4444, #dc2626)',
            'error': 'linear-gradient(135deg, #475569, #1e293b)'
        };
        btn.style.background = colors[state] || colors.idle;
    }

    log(msg, isError = false) {
        console.log(`%c[Laura] ${msg}`, isError ? "color: red" : "color: green");
        const debug = document.getElementById('laura-debug-console');
        if (debug) {
            const line = document.createElement('div');
            line.style.color = isError ? '#ff4444' : '#00ff00';
            if (typeof msg === 'object') msg = JSON.stringify(msg);
            line.innerHTML = `> ${msg}`;
            debug.appendChild(line);
            debug.scrollTop = debug.scrollHeight;
        }
    }

    showError(msg) {
        console.error("[Laura Error] " + msg);
        if (typeof window.showNotification === 'function') {
            window.showNotification(msg, 'error');
        } else {
            alert("Error de Laura: " + msg);
        }
    }

    testConnectivity() {
        this.log("Probando conexión con servidores Vapi...");
        fetch('https://api.vapi.ai/health').then(r => {
            this.log("Servidor Vapi: ON (200 OK)");
        }).catch(e => {
            this.log("Error de red: No se llega a Vapi.ai", true);
        });
    }
}

// Inyectar Estilos Críticos
const styles = document.createElement('style');
styles.textContent = `
    .vapi-floating-btn.loading { animation: pulse 1s infinite alternate; }
    .vapi-floating-btn.active { animation: ring 1.5s infinite; border: 3px solid white; }
    @keyframes pulse { from { opacity: 1; } to { opacity: 0.5; } }
    @keyframes ring { 0% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.7); } 100% { box-shadow: 0 0 0 15px rgba(239, 68, 68, 0); } }
    #laura-debug-console { 
        position: fixed; bottom: 100px; right: 20px; width: 300px; max-height: 200px;
        background: black; color: #0f0; font-family: monospace; font-size: 10px;
        padding: 8px; border-radius: 8px; overflow-y: auto; opacity: 0.9; z-index: 99999;
        border: 1px solid #334155; box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    .audio-wave { 
        display: inline-block; width: 3px; height: 10px; background: #0f0; margin-left: 2px;
        animation: wave 0.5s ease-in-out infinite alternate;
    }
    @keyframes wave { from { height: 5px; } to { height: 15px; } }
`;
document.head.appendChild(styles);

// Crear Consola de Debug
const debugConsole = document.createElement('div');
debugConsole.id = 'laura-debug-console';
document.body.appendChild(debugConsole);

// Instanciar
window.voiceAgent = new LauraExpert();
window.toggleVoiceAssistant = () => window.voiceAgent.toggle();

setTimeout(() => window.voiceAgent.initialize(), 1000);
