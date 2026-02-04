/**
 * iControl API Client
 * Connects to iControl API to fetch real-time data for the dashboard
 */

class IControlAPIClient {
    constructor() {
        this.baseURL = 'https://api.icontrol.emsitel.co/api';
        this.token = null;
        this.isConnected = false;
        this.lastUpdate = null;
    }

    /**
     * Initialize connection with JWT token
     * @param {string} token - JWT token from iControl portal
     */
    connect(token) {
        if (!token) {
            throw new Error('Token JWT requerido');
        }
        this.token = token;
        this.isConnected = true;
        console.log('✅ Conectado a iControl API');
    }

    /**
     * Get token from localStorage (if on same domain or using extension)
     */
    getTokenFromLocalStorage() {
        try {
            const authData = localStorage.getItem('auth');
            if (authData) {
                const parsed = JSON.parse(authData);
                return parsed.accessToken || parsed.token;
            }
        } catch (e) {
            console.warn('No se pudo obtener token de localStorage:', e);
        }
        return null;
    }

    /**
     * Make authenticated request to API
     */
    async request(endpoint, options = {}) {
        if (!this.token) {
            throw new Error('No conectado. Llama a connect() primero.');
        }

        const url = `${this.baseURL}${endpoint}`;
        const headers = {
            'Authorization': `Bearer ${this.token}`,
            'Content-Type': 'application/json',
            ...options.headers
        };

        try {
            const response = await fetch(url, { ...options, headers });

            if (!response.ok) {
                if (response.status === 401) {
                    this.isConnected = false;
                    throw new Error('Token expirado o inválido');
                }
                throw new Error(`Error API: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`Error en request a ${endpoint}:`, error);
            throw error;
        }
    }

    /**
     * Fetch all clients/administrators
     */
    async fetchClients() {
        try {
            const data = await this.request('/admins/?page=1');
            return data.data || data.results || [];
        } catch (error) {
            console.error('Error fetching clients:', error);
            return [];
        }
    }

    /**
     * Fetch recharge reports
     */
    async fetchRecharges() {
        try {
            const data = await this.request('/contracts/recargas-por-cobrar');
            return data.data || data.results || [];
        } catch (error) {
            console.error('Error fetching recharges:', error);
            return [];
        }
    }

    /**
     * Fetch all network nodes (clients with contracts)
     */
    async fetchAllNodes() {
        try {
            const data = await this.request('/contracts/all-nodes');
            return data.data || data.results || [];
        } catch (error) {
            console.error('Error fetching nodes:', error);
            return [];
        }
    }

    /**
     * Fetch complete dashboard data
     */
    async fetchDashboardData() {
        console.log('🔄 Obteniendo datos de iControl...');

        try {
            const [clients, recharges, nodes] = await Promise.all([
                this.fetchClients(),
                this.fetchRecharges(),
                this.fetchAllNodes()
            ]);

            this.lastUpdate = new Date();

            console.log(`✅ Datos obtenidos: ${clients.length} clientes, ${recharges.length} recargas`);

            return {
                clients,
                recharges,
                nodes,
                lastUpdate: this.lastUpdate
            };
        } catch (error) {
            console.error('❌ Error obteniendo datos del dashboard:', error);
            throw error;
        }
    }

    /**
     * Transform API data to dashboard format
     */
    transformToDashboardFormat(apiData) {
        const { clients, recharges, nodes } = apiData;
        const records = [];

        // Map clients to dashboard records
        clients.forEach((client, index) => {
            // Find recharges for this client
            const clientRecharges = recharges.filter(r =>
                r.cliente?.toLowerCase().includes(client.name?.toLowerCase()) ||
                client.name?.toLowerCase().includes(r.cliente?.toLowerCase())
            );

            // Calculate monthly totals
            let oct = 0, nov = 0, dec = 0;
            let lastDate = '';
            let lastAmount = '';

            clientRecharges.forEach(r => {
                const amount = parseFloat(r.recarga_valor || r.recarga || 0);
                const date = r.fecha_recarga || r.fecha;

                if (date) {
                    if (date.includes('/10/2025')) oct += amount;
                    if (date.includes('/11/2025')) nov += amount;
                    if (date.includes('/12/2025')) dec += amount;

                    lastDate = date;
                    lastAmount = amount; // Fixed: Keep as number for sorting
                }
            });

            // Extract city from location
            let city = '';
            const location = client.location || client.ciudad || '';
            if (location.includes('Santa Marta')) city = 'SANTA MARTA';
            else if (location.includes('Cúcuta')) city = 'CUCUTA';
            else if (location.includes('Medellín')) city = 'MEDELLIN';
            else if (location.includes('Cali')) city = 'CALI';
            else if (location.includes('Cartagena')) city = 'CARTAGENA';
            else if (location.includes('Barranquilla')) city = 'BARRANQUILLA';
            else if (location.includes('Montería')) city = 'MONTERIA';
            else {
                const parts = location.split('-');
                if (parts.length > 1) {
                    city = parts[1].trim().split(' ')[0].toUpperCase();
                }
            }

            // Determine status
            const hasDecRecharge = dec > 0;
            const estado = hasDecRecharge ? 'OK' : 'EN RIESGO';

            records.push({
                id: index + 1,
                nombre: client.name || client.nombre || 'Sin nombre',
                ciudad: city,
                telefono: client.phone || client.telefono || '',
                ultimaRecarga: lastDate,
                montoUltima: lastAmount, // Fixed: use montoUltima to match dashboard.js
                month1: oct,
                month2: nov,
                month3: dec,
                frecuencia: clientRecharges.length,
                estado: estado
            });
        });

        return records;
    }

    /**
     * Get connection status
     */
    getStatus() {
        return {
            connected: this.isConnected,
            lastUpdate: this.lastUpdate,
            token: this.token ? '***' + this.token.slice(-8) : null
        };
    }
}

// Create global instance
window.iControlAPI = new IControlAPIClient();
