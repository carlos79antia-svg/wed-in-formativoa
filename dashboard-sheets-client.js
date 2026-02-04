
// ========================================
// Google Sheets API Client
// ========================================

/**
 * Google Sheets Client for iControl Dashboard
 * Connects to Google Sheets and fetches data
 */

const GoogleSheetsClient = {
    // Configuration
    spreadsheetId: '1ux6R5Eu9_bdL0lBYXlJRX_b_rXbBRjkh',
    sheetGid: '240580233', // Specific sheet tab
    sheetName: 'Hoja 1',
    isConnected: false,
    lastFetchTime: null,
    cachedData: null,

    /**
     * Get the CSV export URL for the Google Sheet
     */
    getCSVUrl() {
        // Reverting to standard export for native Sheets
        const timestamp = new Date().getTime() + Math.random(); // Added random to ensure 100% no cache
        return `https://docs.google.com/spreadsheets/d/${this.spreadsheetId}/export?format=csv&gid=${this.sheetGid}&t=${timestamp}`;
    },

    /**
     * Get the JSON export URL using Google Visualization API
     */
    getJSONUrl() {
        const timestamp = new Date().getTime();
        const reqId = Math.floor(Math.random() * 10000);
        return `https://docs.google.com/spreadsheets/d/${this.spreadsheetId}/gviz/tq?tqx=out:json;reqId:${reqId}&headers=1&gid=${this.sheetGid}&t=${timestamp}`;
    },

    /**
     * Connect to Google Sheets and verify access
     */
    async connect() {
        try {
            console.log('🔗 Conectando a Google Sheets...');

            // Try to fetch data to verify connection
            const data = await this.fetchData();

            if (data) {
                this.isConnected = true;
                this.lastFetchTime = new Date();
                console.log('✅ Conectado a Google Sheets exitosamente');
                return true;
            } else {
                throw new Error('No se pudieron obtener datos de la hoja');
            }
        } catch (error) {
            console.error('❌ Error conectando a Google Sheets:', error);
            this.isConnected = false;
            throw error;
        }
    },

    /**
     * Helper: Fetch with timeout
     */
    async fetchWithTimeout(resource, options = {}) {
        const { timeout = 15000 } = options; // Increased default to 15s

        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(resource, {
                ...options,
                signal: controller.signal
            });
            clearTimeout(id);
            return response;
        } catch (error) {
            clearTimeout(id);
            throw error;
        }
    },

    /**
     * Fetch data from Google Sheets as CSV
     */
    async fetchData() {
        try {
            const timestamp = new Date().getTime();
            const url = `${this.getCSVUrl()}&nocache=${timestamp}`;
            console.log('📥 Obteniendo datos CSV (Directo) desde:', url);

            // Attempt 1: Direct (Medium timeout)
            const response = await this.fetchWithTimeout(url, {
                method: 'GET',
                cache: 'no-store',
                headers: { 'Cache-Control': 'no-cache', 'Pragma': 'no-cache' },
                timeout: 10000 // 10s for direct
            });

            if (!response.ok) throw new Error(`HTTP status: ${response.status}`);

            const csvText = await response.text();
            if (this.validateCSV(csvText)) {
                this.cachedData = csvText;
                this.lastFetchTime = new Date();
                return csvText;
            }
        } catch (error) {
            console.warn('⚠️ Intento directo falló:', error.name === 'AbortError' ? 'Timeout' : error.message);

            // Fallback 1: AllOrigins
            try {
                const timestamp = new Date().getTime();
                const freshUrl = `${this.getCSVUrl()}&t=${timestamp}`;
                const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(freshUrl)}&_=${timestamp}`;

                console.log('🔄 Intentando Proxy 1 (AllOrigins)...');
                const proxyResponse = await this.fetchWithTimeout(proxyUrl, {
                    cache: 'no-store',
                    timeout: 20000 // 20s for proxy
                });

                if (!proxyResponse.ok) throw new Error('Proxy 1 status error');
                const proxyText = await proxyResponse.text();

                if (this.validateCSV(proxyText)) {
                    console.log('✅ Datos obtenidos vía Proxy 1');
                    this.cachedData = proxyText;
                    this.lastFetchTime = new Date();
                    return proxyText;
                }
            } catch (p1Err) {
                console.warn('⚠️ Proxy 1 falló:', p1Err.name === 'AbortError' ? 'Timeout' : p1Err.message);

                // Fallback 2: CORSProxy.io
                try {
                    const timestamp = new Date().getTime();
                    const freshUrl = `${this.getCSVUrl()}&t=${timestamp}`;
                    const proxyUrl2 = `https://corsproxy.io/?${encodeURIComponent(freshUrl)}`;

                    console.log('🔄 Intentando Proxy 2 (CORSProxy.io)...');
                    const proxyResponse2 = await this.fetchWithTimeout(proxyUrl2, {
                        cache: 'no-store',
                        timeout: 20000 // 20s for proxy
                    });

                    if (!proxyResponse2.ok) throw new Error('Proxy 2 status error');
                    const proxyText2 = await proxyResponse2.text();

                    if (this.validateCSV(proxyText2)) {
                        console.log('✅ Datos obtenidos vía Proxy 2');
                        this.cachedData = proxyText2;
                        this.lastFetchTime = new Date();
                        return proxyText2;
                    }
                } catch (p2Err) {
                    console.error('❌ Todos los métodos fallaron.');
                    throw new Error('No se pudo conectar a Google Sheets (Timeout o Bloqueo).');
                }
            }
        }
        throw new Error('Fallo general de conexión.');
    },

    /**
     * Helper to validate CSV content
     */
    validateCSV(text) {
        if (!text || text.trim() === '') return false;
        if (text.includes('<html') || text.includes('<!DOCTYPE')) {
            throw new Error('Respuesta inválida (HTML detectado). Hoja privada?');
        }
        return true;
    },

    /**
     * Fetch data as JSON using Google Visualization API
     */
    async fetchDataAsJSON() {
        try {
            const timestamp = new Date().getTime();
            const url = `${this.getJSONUrl()}&cb=${timestamp}`;
            console.log('📥 Obteniendo datos JSON (GVIZ)...');

            const response = await this.fetchWithTimeout(url, {
                method: 'GET',
                cache: 'no-store',
                timeout: 4000 // 4s timeout
            });

            if (!response.ok) throw new Error(`HTTP status: ${response.status}`);

            let text = await response.text();

            // ... (rest of parsing logic stays same, just ensuring catch handles it)
            if (text.includes('<html') || text.includes('<!DOCTYPE')) {
                throw new Error('La hoja no es pública o requiere login.');
            }

            const startDiv = text.indexOf('{');
            const endDiv = text.lastIndexOf('}');

            if (startDiv === -1 || endDiv === -1) {
                throw new Error('Formato de respuesta de Google inválido');
            }

            const jsonText = text.substring(startDiv, endDiv + 1);
            const data = JSON.parse(jsonText);

            if (data.status === 'error') {
                throw new Error(data.errors[0].detailed_message || 'Error en la respuesta de Google');
            }

            console.log('📊 Columnas detectadas (GVIZ): OK');
            this.lastFetchTime = new Date();
            return this.convertJSONToCSV(data);

        } catch (error) {
            console.error('❌ Error en fetchDataAsJSON:', error.name === 'AbortError' ? 'Timeout' : error.message);
            throw error;
        }
    },

    /**
     * Convert Google Visualization API JSON to CSV format
     */
    convertJSONToCSV(data) {
        try {
            const table = data.table;
            const cols = table.cols;
            const rows = table.rows;

            // Build CSV header
            const headers = cols.map(col => col.label || col.id);

            // Build CSV rows
            const csvRows = rows.map(row => {
                return row.c.map(cell => {
                    if (!cell || cell.v === null || cell.v === undefined) {
                        return '';
                    }

                    let value = cell.f || cell.v; // Use formatted value if available

                    // Escape quotes and wrap in quotes if contains comma
                    if (typeof value === 'string') {
                        value = value.replace(/"/g, '""');
                        if (value.includes(',') || value.includes('"') || value.includes('\n')) {
                            value = `"${value}"`;
                        }
                    }

                    return value;
                }).join(',');
            });

            // Combine header and rows
            return [headers.join(','), ...csvRows].join('\n');

        } catch (error) {
            console.error('❌ Error convirtiendo JSON a CSV:', error);
            throw error;
        }
    },

    /**
     * Disconnect from Google Sheets
     */
    disconnect() {
        this.isConnected = false;
        this.cachedData = null;
        console.log('🔌 Desconectado de Google Sheets');
    },

    /**
     * Get connection status
     */
    getStatus() {
        return {
            isConnected: this.isConnected,
            lastFetchTime: this.lastFetchTime,
            hasCachedData: !!this.cachedData,
            spreadsheetId: this.spreadsheetId
        };
    },

    /**
     * Update spreadsheet ID
     */
    setSpreadsheetId(id) {
        this.spreadsheetId = id;
        this.isConnected = false;
        this.cachedData = null;
        console.log('📝 ID de hoja actualizado:', id);
    }
};

// Make it globally available
window.GoogleSheetsClient = GoogleSheetsClient;

console.log('📊 Google Sheets Client cargado');
