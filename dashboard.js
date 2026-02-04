// Data Storage
let dashboardData = {
    records: [],
    kpis: {
        totalRecargas: 0,
        clientesOK: 0,
        clientesRiesgo: 0,
        ciudadesActivas: 0,
        totalOctubre: 0,
        totalNoviembre: 0,
        totalDiciembre: 0
    },
    isConnectedToAPI: false,
    useRealTimeData: false,
    isConnectedToSheets: false,
    useGoogleSheets: false,
    config: {
        refreshInterval: 300000 // default 5 min
    },
    monthLabels: ['Noviembre', 'Diciembre', 'Enero']
};

// Raw Data from extraction
const clients_raw = [
    { "Name": "JAIRO ERNESTO BERNAL MUNERA", "Contact": "mitlos_mayo@hotmail.com - 301 3462449", "Location": "-" },
    { "Name": "CESAR AUGUSTO OBREGÓN RODRIGUEZ", "Contact": "cesarobregon655@yahoo.com - 3148635645", "Location": "-" },
    { "Name": "RIZBUR", "Contact": "jlopezb@rizbur.com - 5784955", "Location": "-" },
    { "Name": "CARLOS ANTIA", "Contact": "carlos79.antia@gmail.com - 3214021230", "Location": "Norte de Santander - Cúcuta Av 3 calle 11 centro" },
    { "Name": "BODEGA ICONTROL", "Contact": "carlos79.antia@hotmail.com - 3214021230", "Location": "Norte de Santander - Cúcuta AV 2 CALL11 OFICINA 504" },
    { "Name": "Alberto Bello Acosta", "Contact": "abello@hanlercolombia.com - 3003850468", "Location": "Magdalena - Santa Marta Apto 501 Pozos Colorados Cr4 Cl 102-40" },
    { "Name": "LATITUD 11", "Contact": "contacto@latitud11.com - 3002433349", "Location": "Magdalena - Santa Marta CR 4 CL 126-40 Apto 503 Bello Horizonte" },
    { "Name": "ANY CAROLINA SAENZ PEÑALOZA", "Contact": "any.c.saenz@gmail.com - 3162271915", "Location": "Magdalena - Santa Marta Cr 4 #102 - 40 edificio Salinas del Mar, apto 905 Santa Marta" },
    { "Name": "Heidy Pacheco", "Contact": "zaideraminradatovio@gmail.com - 3122967523", "Location": "Córdoba - Montería calle 35 2w-27 apto 202- barro magdalena , monteria" },
    { "Name": "RAFAEL FELIPE GÓMEZ URIBE", "Contact": "info@rafaelgomezabogado.com - 3002433349", "Location": "Magdalena - Santa Marta Apto 902 Edf. Horizonte Plaza Brr. Bello Horizonte #103-417 Cra 4" },
    { "Name": "JONATHAN SERRANO", "Contact": "jnathan.serrano94@hotmail.com - 3204977102", "Location": "Norte de Santander - Cúcuta Apto. 911 Torre 3 Edf. Silver Park" },
    { "Name": "JULIE CAROLINA RODRIGUEZ FORERO", "Contact": "carohoney@hotmail.com - 3144019009", "Location": "Atlántico - Barranquilla Apto. 904 Top.1 Cr 42g-105 Cl. 98" },
    { "Name": "EVERYPLACE SAS", "Contact": "facturacion@everyplace.co - 3206954113", "Location": "Antioquia - Medellín Apto 707 Edf. El Verjel Calle 7AA #30-244 El poblado" },
    { "Name": "MARTHA LUCILA FORERO GÓMEZ", "Contact": "marthadelfinfg@gmail.com - 3138405499", "Location": "Magdalena - Santa Marta Apto 210 AK9383 Cr 2 #CL8-48 Rodadero" },
    { "Name": "IVAN ENRIQUE RODRIGUEZ", "Contact": "ivanerodriguezace@hotmail.com - 3108156037", "Location": "Norte de Santander - Cúcuta Ave 0a 2n 20 Apartahotel Luxory Suite S A S Lleras Restrepo" },
    { "Name": "JORGE LUIS ALZATE MARIN", "Contact": "jorgezato_@hotmail.com - 3148513834", "Location": "Antioquia - Medellín Interior 601 Cra. 78B #51-9" },
    { "Name": "DANIEL ROJAS", "Contact": "danielrojasmora@gmail.com - 3002433349", "Location": "Magdalena - Santa Marta Apto. 302 Tayrona Bis Cra 4 N°122 - 76" },
    { "Name": "ALEJANDRA CASTILLO", "Contact": "alecastillomunera@gmail.com - 3186591145", "Location": "Magdalena - Santa Marta CR4 CL 102 - 40 TO 6 APTO 706 POZOS COLORADOS" },
    { "Name": "CLARA INES HERNANDEZ", "Contact": "clarahb5@gimail.com - 3146300155", "Location": "Magdalena - Santa Marta crr4# 122-76 apto 206 belle horizonte" },
    { "Name": "MARIA LOLA FALLA ROJAS", "Contact": "marialolafalla@gmail.com - 3158953893", "Location": "Huila - Rivera calle 3 # 9 municipio rivera" },
    { "Name": "MARIA JOSE SANCHEZ ARMENTA", "Contact": "mariastayhome@gmail.com - 3013675419", "Location": "Magdalena - Santa Marta Magdalena - Santa Marta crr4# 122-76 apto 206 belle horizonte" },
    { "Name": "SOL ANGEL PINEDA MERA", "Contact": "solangelpinedam@gmail.com - 3013798400", "Location": "Valle del Cauca - Cali AV 3 NORTE # 59-76 APT 01-1406" },
    { "Name": "JULIAN CASTILLO ADMINISTRADOR", "Contact": "thor189@gmail.com - 3124566445", "Location": "Magdalena - Santa Marta Calle 20 # 25 - 67" },
    { "Name": "Javier Alfredo Rodriguez Barrios", "Contact": "jarodriguezba@gmail.com - 3002661553", "Location": "Magdalena - Santa Marta cr 4 cl 102-40 torre1 apto 405 pozos colorados" },
    { "Name": "DANIEL ALBERTO GOMEZ BONETT", "Contact": "arqdanielgb@gmail.com - 3104701536", "Location": "Norte de Santander - Cúcuta AUTO.PISTA SAN ANTONIO TOR1 APT 717 SILVERT PARK" },
    { "Name": "SOLANO MAGDANIEL DAMELIS MORAIMA", "Contact": "dsm.vivirmejor@gmail.com - 3006664406", "Location": "Cesar - Valledupar CRA 14 9C-48 APTO 01" },
    { "Name": "MONICA ALARCON", "Contact": "aloharentsantamarta@gmail.com - 3160489297", "Location": "Magdalena - Santa Marta APTO. 501 TO 1 CRA. 4 CL. 102-40 POZOS COLORADOS-SANTA MARTA" },
    { "Name": "Isha PRUEBA", "Contact": "idve2530@gmail.com - 3124324620", "Location": "Norte de Santander - Cúcuta Autopista cucuta San Mateo Torre 2 Silver Park" },
    { "Name": "ALEX MARCELO MALAVER BARRERA", "Contact": "alexmb90@hotmail.com - 3105608544", "Location": "Magdalena - Santa Marta CR 4 CL 102-40 TO 6 APTO 502 POZOS COLORADOS, SANTA MARTA" },
    { "Name": "MARIA TERESA HERRERA", "Contact": "mariateresah05@gmail.com - 3153975638", "Location": "Magdalena - Santa Marta APTO. 1106 AREIA CRA. 3 N° 75 - 120-SANTA MARTA" },
    { "Name": "FRANCISCO FALABELLA FALABELLA", "Contact": "ffalabella@gmail.com - 3206519676", "Location": "Valle del Cauca - Cali CALLE 11B 101B-30 APTO 404 EDIFCIO VERTIKA CALI" },
    { "Name": "LENIS MARLENY VARGAS", "Contact": "marlenevargaslenis@hotmail.com - 3008031820", "Location": "La Guajira - Riohacha CALLE 6#3-30 APTO 201 RIOHACHA, LA GUAJIRA" },
    { "Name": "SANDRA MILENA LOPEZ AGUIRRE", "Contact": "samilo-33@hotmail.com - 3505930832", "Location": "Norte de Santander - Cúcuta CRA 2 1-71 mnz 3 casa 11cnj ZAKURA SILVER BARRIO LOMITAS ,VILLA" },
    { "Name": "Aneidy Brigitt Camero", "Contact": "brigittneira14@gmail.com - 3122949104", "Location": "Norte de Santander - Cúcuta av 28 #19-71 torre 2 apto 213 Terranova" },
    { "Name": "Luisa fernanda zambrano rodriguez", "Contact": "lfzambranor@hotmail.com - 3187691110", "Location": "Bolívar - Cartagena de Indias carrera 14 #48-15 apto 2006 torices" }
];

const reports_raw = [
    // Octubre 2025 (for reference, but won't show in new window)
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "22/10/2025, 12:22 PM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "17/10/2025, 02:12 PM" },

    // Noviembre 2025 - Month 1
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "2199 1432 8534 6595 6575", "Fecha": "28/11/2025, 02:25 PM" },
    { "Contrato": "IC169", "Cliente": "Maria Lola Falla Rojas", "Serial": "0022000036545", "Recarga ($)": "$26,352.00", "Token": "6890 5773 5989 1914 1045", "Fecha": "10/11/2025, 12:38 AM" },
    { "Contrato": "IC106", "Cliente": "Javier Alfredo Rodriguez Barrios", "Serial": "0022000036040", "Recarga ($)": "$28,224.00", "Token": "1913 5375 8603 8031 5337", "Fecha": "15/11/2025, 01:37 PM" },
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "20/11/2025, 10:00 AM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "25/11/2025, 04:15 PM" },

    // Diciembre 2025 - Month 2
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "7227 4463 5223 0533 8134", "Fecha": "14/12/2025, 09:21 PM" },
    { "Contrato": "IC106", "Cliente": "Javier Alfredo Rodriguez Barrios", "Serial": "0022000036040", "Recarga ($)": "$28,224.00", "Token": "1913 5375 8603 8031 5337", "Fecha": "05/12/2025, 01:37 PM" },
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "20/12/2025, 10:00 AM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "18/12/2025, 04:15 PM" },
    { "Contrato": "IC169", "Cliente": "Maria Lola Falla Rojas", "Serial": "0022000036545", "Recarga ($)": "$26,352.00", "Token": "6890 5773 5989 1914 1045", "Fecha": "22/12/2025, 09:30 AM" },

    // Enero 2026 - Month 3 (Current Month)
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "10/01/2026, 10:00 AM" },
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "7227 4463 5223 0533 8134", "Fecha": "15/01/2026, 09:21 PM" },
    { "Contrato": "IC106", "Cliente": "Javier Alfredo Rodriguez Barrios", "Serial": "0022000036040", "Recarga ($)": "$28,224.00", "Token": "1913 5375 8603 8031 5337", "Fecha": "12/01/2026, 02:15 PM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "08/01/2026, 11:30 AM" }
];

// Fixed months: Octubre, Noviembre, Diciembre 2025
// No longer using dynamic month calculation

function generateCSVFromRaw() {
    // FIXED MONTHS: Noviembre 2025, Diciembre 2025, Enero 2026
    const m1 = { name: 'Noviembre', index: 10, year: 2025, key: 'month1' };
    const m2 = { name: 'Diciembre', index: 11, year: 2025, key: 'month2' };
    const m3 = { name: 'Enero', index: 0, year: 2026, key: 'month3' };

    // Store fixed labels in global config for UI to use
    dashboardData.monthLabels = [m1.name, m2.name, m3.name];

    const header = `ITEM,NOMBRE CON APARTAMENTO,CIUDAD,TIPO DE CONTRATO,MES DE INFORME,TELEFONO,ULTIMA FECHA DE RECARGA DEL MES,MONTO ULTIMA RECARGA $,${m1.key},${m2.key},${m3.key},MONTO TOTAL MES $,FRECUENCIA DE RECARGA X MES ACTUAL,ESTADO,RESPUESTA,OBSERVACIÓN`;
    let rows = [header];

    clients_raw.forEach((client, i) => {
        const name = client.Name;
        const contact = client.Contact;
        const phone = contact.includes("-") ? contact.split("-").pop().trim() : "";

        const location = client.Location;
        let city = "-";
        if (location.includes("Santa Marta")) city = "SANTA MARTA";
        else if (location.includes("Montería")) city = "MONTERIA";
        else if (location.includes("Cúcuta")) city = "CUCUTA";
        else if (location.includes("Cali")) city = "CALI";
        else if (location.includes("Medellín")) city = "MEDELLIN";
        else if (location.includes("Huila")) city = "HUILA";
        else if (location.includes("Rivera")) city = "RIVERA";
        else if (location.includes("Valledupar")) city = "VALLEDUPAR";
        else if (location.includes("Riohacha")) city = "RIOHACHA";
        else if (location.includes("Cartagena")) city = "CARTAGENA";
        else if (location !== "-") {
            const parts = location.split("-");
            if (parts.length > 1) {
                city = parts[1].trim().split(" ")[0].replace(",", "").toUpperCase();
            }
        }

        const client_reports = reports_raw.filter(r =>
            r.Cliente.toLowerCase().includes(name.toLowerCase()) ||
            name.toLowerCase().includes(r.Cliente.toLowerCase())
        );

        let last_date = "";
        let last_amount = "";
        let m1_sum = 0;
        let m2_sum = 0;
        let m3_sum = 0;

        // Filter for fixed window: Octubre, Noviembre, Diciembre 2024
        const window_reports = client_reports.filter(r => {
            const parts = r.Fecha.split(',')[0].split('/');
            if (parts.length < 3) return false;
            const rDate = new Date(parts[2], parts[1] - 1, parts[0]);
            const rMonth = rDate.getMonth();
            const rYear = rDate.getFullYear();

            // Check if in fixed window (Oct, Nov, Dec 2024)
            return (rMonth === m1.index && rYear === m1.year) ||
                (rMonth === m2.index && rYear === m2.year) ||
                (rMonth === m3.index && rYear === m3.year);
        });

        const freq = window_reports.length;

        window_reports.forEach(r => {
            const amt = parseFloat(r["Recarga ($)"].replace(/[$,]/g, "").trim());
            const parts = r.Fecha.split(',')[0].split('/');
            const rDate = new Date(parts[2], parts[1] - 1, parts[0]);
            const rMonth = rDate.getMonth();

            if (rMonth === m1.index) m1_sum += amt;
            if (rMonth === m2.index) m2_sum += amt;
            if (rMonth === m3.index) m3_sum += amt;

            // Update last info
            last_date = r.Fecha.split(",")[0];
            last_amount = r["Recarga ($)"];
        });

        const total_mes = m1_sum + m2_sum + m3_sum;

        // NEW CLASSIFICATION LOGIC (Corrected):
        // STRICTLY based on frequency (having recharges in current month)
        // OK = Has recharges in Diciembre (m3 > 0)
        // EN RIESGO = No recharges in Diciembre (m3 = 0)

        const hasDecemberRecharge = m3_sum > 0;
        const estado = hasDecemberRecharge ? "OK" : "EN RIESGO";

        // Format with quotes for names/cities with commas
        const row = `${i + 1},"${name}","${city}",MEMBRESIA,${m3.name.toUpperCase()},"${phone}","${last_date}","${last_amount}",${m1_sum},${m2_sum},${m3_sum},${total_mes},${freq},"${estado}",,`;
        rows.push(row);
    });

    return rows.join("\n");
}


// Charts
let ciudadChart, estadoChart, recargasChart, mensualChart;

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', function () {
    // Try to auto-connect if API client is available
    if (window.iControlAPI) {
        tryAutoConnect();
    }

    // Try to auto-connect to Sheets (Default: FALSE - Prefer Sample Data for Stability)
    const useSheets = localStorage.getItem('useGoogleSheets');
    if (useSheets === 'true') {
        // Connect to Sheets directly (it will call loadDataFromCSV inside)
        setTimeout(() => connectToGoogleSheets(), 100);
    } else {
        // Load Sample Data (local 2026 data with Nov-Dec-Jan)
        console.log('📂 Cargando Datos de Ejemplo (Local)...');
        loadDataFromSampleData();
    }

    updateLastUpdateTime();
    updateConnectionStatus();

    // Auto-refresh based on config
    setupAutoRefresh();
});

function setupAutoRefresh() {
    if (window.refreshTimer) clearInterval(window.refreshTimer);
    window.refreshTimer = setInterval(() => {
        loadDataFromCSV();
        updateLastUpdateTime();
    }, dashboardData.config.refreshInterval);
}

function updateRefreshInterval(ms) {
    dashboardData.config.refreshInterval = parseInt(ms);
    setupAutoRefresh();
    showNotification(`⏱️ Intervalo de actualización: ${ms / 60000} min`, 'info');
}

// Load Data from CSV
async function loadDataFromCSV() {
    try {
        showLoading(true);

        // Priority: Google Sheets > API > Sample Data
        if (dashboardData.useGoogleSheets && window.GoogleSheetsClient) {
            // Re-connect if disconnected
            if (!window.GoogleSheetsClient.isConnected) {
                console.log('🔄 Re-conectando a Google Sheets...');
                await window.GoogleSheetsClient.connect();
            }
            await loadDataFromGoogleSheets();
        } else if (dashboardData.useRealTimeData && window.iControlAPI && window.iControlAPI.isConnected) {
            await loadDataFromAPI();
        } else {
            // Fallback to sample data
            loadDataFromSampleData();
        }

        showLoading(false);

    } catch (error) {
        console.error('Error loading data:', error);
        showLoading(false);
        showNotification('❌ Error al cargar datos', 'error');

        // Fallback to sample data on error
        loadDataFromSampleData();
    }
}

// Load data from API
async function loadDataFromAPI() {
    try {
        console.log('📡 Cargando datos desde iControl API...');

        const apiData = await window.iControlAPI.fetchDashboardData();
        const records = window.iControlAPI.transformToDashboardFormat(apiData);

        // Sort: EN RIESGO first, then by ID
        records.sort((a, b) => {
            if (a.estado === 'EN RIESGO' && b.estado !== 'EN RIESGO') return -1;
            if (a.estado !== 'EN RIESGO' && b.estado === 'EN RIESGO') return 1;
            return parseInt(a.id) - parseInt(b.id);
        });

        dashboardData.records = records;
        calculateKPIs();
        updateDashboard();

        showNotification('✅ Datos actualizados desde iControl', 'success');
        updateConnectionStatus();

    } catch (error) {
        console.error('Error loading from API:', error);
        dashboardData.isConnectedToAPI = false;
        dashboardData.useRealTimeData = false;
        updateConnectionStatus();
        throw error;
    }
}

// Load data from Google Sheets
async function loadDataFromGoogleSheets() {
    try {
        console.log('📊 Cargando datos desde Google Sheets...');
        let csvData;

        // Try faster JSON/GVIZ API first
        try {
            console.log('🚀 Intentando carga rápida (GVIZ)...');
            csvData = await window.GoogleSheetsClient.fetchDataAsJSON();
        } catch (jsonError) {
            console.warn('⚠️ Carga rápida falló, intentando método CSV estándar:', jsonError);
            // Fallback to standard CSV export
            csvData = await window.GoogleSheetsClient.fetchData();
        }

        if (csvData) {
            window.lastRawHeaders = csvData.split('\n')[0]; // Capture raw headers for debug
            console.log('📝 Cabeceras RAW detectadas:', window.lastRawHeaders);
        }

        const rows = parseCSV(csvData);

        // Log a sample to verify freshness
        if (rows.length > 0) {
            console.log('📑 Muestra de datos sincronizados (Primeros 3):');
            console.table(rows.slice(0, 3));
        }

        // Explicitly set month labels for the UI
        dashboardData.monthLabels = ['Noviembre', 'Diciembre', 'Enero'];

        // Process data
        let records = processRecords(rows);

        // Sort: EN RIESGO first, then by ID
        records.sort((a, b) => {
            if (a.estado === 'EN RIESGO' && b.estado !== 'EN RIESGO') return -1;
            if (a.estado !== 'EN RIESGO' && b.estado === 'EN RIESGO') return 1;
            return parseInt(a.id) - parseInt(b.id);
        });

        dashboardData.records = records;

        // Update dashboard
        calculateKPIs();
        updateDashboard();

        // Sync timestamp and count for the notification
        const timeStr = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
        const count = dashboardData.records.length;

        const syncLabel = document.getElementById('sheetsSyncStatus');
        if (syncLabel) syncLabel.innerHTML = `Sincronizado: ${timeStr}`;

        showNotification(`✅ Sincronizado ${timeStr} (SISTEMA V9.0 ENE)`, 'success');

        if (count === 0) {
            showNotification('⚠️ No se encontraron clientes en la hoja', 'warning');
        }

        // Update dashboard
        calculateKPIs();
        updateDashboard();

        // Mark as connected only AFTER successfully loading data
        dashboardData.isConnectedToSheets = true;
        updateConnectionStatus();

    } catch (error) {
        console.error('Error loading from Google Sheets:', error);

        // Don't disable flag immediately, just warn
        // dashboardData.isConnectedToSheets = false; 

        if (window.GoogleSheetsClient) window.GoogleSheetsClient.isConnected = false;
        updateConnectionStatus();

        showNotification('⚠️ No se pudo cargar Google Sheets. Usando datos locales.', 'warning');

        // AUTOMATIC FALLBACK TO SAMPLE DATA
        console.log('🔄 Fallback automático a Datos de Ejemplo...');
        loadDataFromSampleData();

        // We don't throw here so the app keeps running with sample data
    }
}

// Load data from sample data (original method)
function loadDataFromSampleData() {
    // Generate CSV dynamically from raw data
    const generatedCSV = generateCSVFromRaw();
    const rows = parseCSV(generatedCSV);

    // Process data
    let records = processRecords(rows);

    // Sort: EN RIESGO first, then by ID
    records.sort((a, b) => {
        if (a.estado === 'EN RIESGO' && b.estado !== 'EN RIESGO') return -1;
        if (a.estado !== 'EN RIESGO' && b.estado === 'EN RIESGO') return 1;
        return parseInt(a.id) - parseInt(b.id);
    });

    dashboardData.records = records;

    // Update dashboard
    calculateKPIs();
    updateDashboard();

    showNotification('ℹ️ Usando Datos de Ejemplo (Modo Local)', 'info');
}

// Helper to show Source Badge
function updateSourceBadge(source) {
    let badge = document.getElementById('dataSourceBadge');
    if (!badge) {
        badge = document.createElement('div');
        badge.id = 'dataSourceBadge';
        badge.style.position = 'fixed';
        badge.style.bottom = '10px';
        badge.style.right = '10px';
        badge.style.padding = '6px 12px';
        badge.style.borderRadius = '20px';
        badge.style.fontSize = '0.75rem';
        badge.style.fontWeight = 'bold';
        badge.style.zIndex = '9999';
        document.body.appendChild(badge);
    }

    if (source === 'live') {
        badge.textContent = '🟢 Google Sheets (En Vivo)';
        badge.style.background = 'rgba(16, 185, 129, 0.2)';
        badge.style.color = '#10b981';
        badge.style.border = '1px solid #10b981';
    } else {
        badge.textContent = '🟠 Datos de Ejemplo';
        badge.style.background = 'rgba(245, 158, 11, 0.2)';
        badge.style.color = '#f59e0b';
        badge.style.border = '1px solid #f59e0b';
    }
}

// Parse CSV (supports comma and semicolon)
function parseCSV(csvText) {
    if (!csvText) return [];

    let lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');
    if (lines.length < 1) return [];

    // Detect separator (comma or semicolon)
    const firstLine = lines[0];
    const commaCount = (firstLine.match(/,/g) || []).length;
    const semicolonCount = (firstLine.match(/;/g) || []).length;
    const separator = semicolonCount > commaCount ? ';' : ',';

    console.log(`📡 Separador detectado: "${separator}"`);

    const headers = parseCSVLine(lines[0], separator);
    console.log('📡 Cabeceras detectadas:', headers);

    // Diagnostic Alert (Only if headers look weird)
    if (headers.length < 5) {
        console.error('❌ Cabeceras insuficientes detectadas');
    }

    const rows = [];

    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i], separator);
        if (values.length >= 1) {
            const row = {};
            headers.forEach((header, index) => {
                const headKey = header ? header.trim() : `Col${index}`;
                row[headKey] = values[index] !== undefined ? values[index].trim() : '';
            });
            rows.push(row);
        }
    }

    return rows;
}

// Parse CSV Line (handles quotes and chosen separator)
function parseCSVLine(line, separator = ',') {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];

        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === separator && !inQuotes) {
            values.push(current);
            current = '';
        } else {
            current += char;
        }
    }

    values.push(current);
    return values;
}

// Process Records
function processRecords(rows) {
    return rows.map((row, index) => {
        // Clean money values (Handles $1.000,00, $1,000.00, 1000, etc.)
        const cleanMoney = (value) => {
            if (value === undefined || value === null || value === '') return 0;

            // Remove currency symbols, spaces, and other non-numeric chars except , . -
            let str = value.toString().replace(/[^\d,.-]/g, '').trim();

            if (!str) return 0;

            // Smart separation detection - standard heuristic
            if (str.includes(',') && str.includes('.')) {
                if (str.lastIndexOf(',') > str.lastIndexOf('.')) {
                    str = str.replace(/\./g, '').replace(',', '.');
                } else {
                    str = str.replace(/,/g, '');
                }
            } else if (str.includes(',')) {
                const parts = str.split(',');
                if (parts.length > 2 || parts[parts.length - 1].length !== 2) {
                    str = str.replace(/,/g, '');
                } else {
                    str = str.replace(',', '.');
                }
            } else if (str.includes('.')) {
                const parts = str.split('.');
                if (parts.length > 2 || (parts[parts.length - 1].length !== 2 && parts[parts.length - 1].length === 3)) {
                    str = str.replace(/\./g, '');
                }
            }

            const parsed = parseFloat(str);
            if (isNaN(parsed)) return 0;

            // If it's effectively zero (avoid tiny scientific notation)
            if (Math.abs(parsed) < 0.01) return 0;

            return parsed;
        };

        // Helper to normalize strings
        const normalize = (str) => {
            if (!str) return '';
            return str.toString().toLowerCase()
                .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
                .trim();
        };

        // Flexible getValue with exclusion
        const getValue = (searchKeys, requireExact = false, excludeKeys = []) => {
            const rowKeys = Object.keys(row);
            const searchNormalized = searchKeys.map(k => normalize(k));
            const excludeNormalized = excludeKeys.map(k => normalize(k));

            // Helper to check exclusion
            const isExcluded = (key) => {
                if (excludeNormalized.length === 0) return false;
                const normKey = normalize(key);
                return excludeNormalized.some(ex => normKey.includes(ex));
            };

            // 1. Try normalized exact match
            for (const rKey of rowKeys) {
                if (isExcluded(rKey)) continue;
                const normRKey = normalize(rKey);
                if (searchNormalized.includes(normRKey)) return row[rKey];
            }

            // 2. Try partial match
            if (!requireExact) {
                for (const rKey of rowKeys) {
                    if (isExcluded(rKey)) continue;
                    const normRKey = normalize(rKey);
                    for (const sNorm of searchNormalized) {
                        if (sNorm.length > 3 && (normRKey.includes(sNorm) || sNorm.includes(normRKey))) {
                            return row[rKey];
                        }
                    }
                }
            }
            return '';
        };

        // --- IMPROVED MONTH MATCHING LOGIC (V9.0 - ENE/FEB) ---
        // Exclude common non-financial columns AND Payment/Bill columns
        // REMOVED 'total' from exclusions as it might block "Total Recargas"
        // REMOVED 'pago', 'pagos' to allow "Pago Diciembre" or "Pagos Mes" columns
        const commonExclusions = [
            'estado', 'status', 'observacion', 'comment', 'nota', 'frecuencia', 'veces', 'periodo',
            'año', 'year', 'deuda', 'factura', 'bill', 'saldo', 'pendiente'
        ];

        // Month 1 (Noviembre)
        const m1Financial = ['Recarga Noviembre', 'Monto Noviembre', 'Valor Recarga Noviembre', 'Recarga Nov', 'Recargas Noviembre', 'month1'];
        const m1Generic = ['Noviembre', 'Nov', 'Mes 1', 'Recarga Mes 1', 'Monto Mes 1', 'month1'];

        let m1_val = cleanMoney(getValue(m1Financial, false, commonExclusions));
        if (m1_val === 0) m1_val = cleanMoney(getValue(m1Generic, false, commonExclusions));

        // Month 2 (Diciembre)
        const m2Financial = [
            'DICIEMBE', 'Diciembe', // Explicit Typo from User Sheet
            'Recarga Diciembre', 'Recargas Diciembre', 'Monto Recarga Diciembre',
            'Recarga Dic', 'Recargas Dic', 'Monto Dic',
            'Diciembre', 'Dic', 'month2'
        ];
        // Generic fallback for Month 2
        const m2Generic = ['Mes 2', 'Recarga Mes 2', 'Monto Mes 2', 'month2'];

        let m2_val = cleanMoney(getValue(m2Financial, false, commonExclusions));
        if (m2_val === 0) m2_val = cleanMoney(getValue(m2Generic, false, commonExclusions));

        // Month 3 (Enero - Actual)
        const m3Financial = [
            'Recarga Enero', 'Recargas Enero', 'Monto Recarga Enero',
            'Recarga Ene', 'Recargas Ene', 'Monto Ene',
            'Recarga Mes 3', 'Monto Mes 3', 'Valor Recarga Mes 3',
            'Enero', 'Ene', 'Jan', 'month3'
        ];

        let m3_val = cleanMoney(getValue(m3Financial, false, commonExclusions));

        // Fallback: Search for ANYTHING with "Enero"/"Ene"/"01" BUT STRICTLY FINANCIAL
        if (m3_val === 0) {
            const rowKeys = Object.keys(row);
            const targetMonthStrs = ['ene', 'jan', '/01', '-01', 'mes 3', 'actual'];

            // Strictly exclude anything that might be total payment, due amount, date, phone etc.
            const strictExclusions = [...commonExclusions, 'id', 'item', 'tel', 'cel', 'doc', 'fecha', 'ciudad', 'nom', 'cliente', 'precio', 'total'];

            for (const key of rowKeys) {
                const normKey = normalize(key);

                // 1. Must contain month indicator
                const isMonthMatch = targetMonthStrs.some(s => normKey.includes(s));
                if (!isMonthMatch) continue;

                // 2. Must NOT contain excluded words
                if (strictExclusions.some(ex => normKey.includes(ex))) continue;

                // CHECK VALUE: Must be a decent number
                const val = cleanMoney(row[key]);
                if (val > 100) {
                    if (val === 2024 || val === 2025) continue; // Year check

                    m3_val = val;
                    if (index === 0) console.log(`☢️ Nuclear Strict Match Enero: "${key}" = ${m3_val}`);
                    break;
                }
            }
        }

        if (index === 0) {
            console.log('🔍 Auditoría de Columnas (V8 - Live Headers):', { Oct: m1_val, Nov: m2_val, Dic: m3_val });
        }

        // Total
        const total = m1_val + m2_val + m3_val;

        // Extract Frecuencia EARLY for status logic
        const rawFreq = getValue(['FRECUENCIA DE RECARGA X MES ACTUAL', 'FRECUENCIA', 'Veces', 'Freq', 'Cant', 'Cantidad']);
        let frecuencia = 0;
        let hasExplicitFreq = false;

        if (rawFreq !== '' && rawFreq !== undefined && rawFreq !== null) {
            frecuencia = parseFloat(rawFreq.toString().replace(/[^\d]/g, '')) || 0;
            hasExplicitFreq = true;
            if (index === 0) console.log('✅ Columna Frecuencia detectada y procesada.');
        }

        // Fallback: If no freq column exists (not just 0), but money exists, assume 1
        if (!hasExplicitFreq && frecuencia === 0 && m3_val > 0) {
            frecuencia = 1;
        }


        // --- STATUS DETERMINATION (V8 - FINAL USER REQUEST) ---
        // Request: "Toma la informacion de la columna estado de la pagina de dray"
        // Priority: 
        // 1. Explicit "Estado" Column from Sheet (Absolute Truth if present)
        // 2. Triple Check Calculation (only if Status is empty)

        // Extract Date Validity (needed for fallback calculation)
        const rawDate = getValue(['ULTIMA FECHA', 'Fecha', 'Date']) || '';
        let isRecentDate = false;
        if (rawDate) {
            // Check for December or November string patterns (e.g. 15/12/2025, 12-2025, Dic)
            // Using loose check to match "12/" or "/12" or "Dic" or "Nov" or "/11"
            const d = rawDate.toString().toLowerCase();
            if (d.includes('/12') || d.includes('-12') || d.includes('dic') || d.includes('dec')) isRecentDate = true;
            if (d.includes('/11') || d.includes('-11') || d.includes('nov')) isRecentDate = true; // Tolerance for late Nov
        }

        // 1. Check Explicit Column
        const statusCols = ['ESTADO ', 'Estado', 'Status', 'Clasificacion', 'Situacion', 'Condicion'];
        let explicitStatus = getValue(statusCols);

        let finalStatus = 'EN RIESGO'; // Default

        // Normalize Explicit Status
        if (explicitStatus) {
            const st = explicitStatus.toString().toUpperCase().trim();
            // Map known values
            if (st === 'OK' || st === 'AL DIA' || st === 'PAGO' || st === 'ACTIVO') {
                finalStatus = 'OK';
            } else if (st === 'EN RIESGO' || st === 'MORA' || st === 'DEUDA' || st === 'PENDIENTE') {
                finalStatus = 'EN RIESGO';
            } else {
                // If text exists but isn't a clear keyword (e.g. "Acuerdo"), use it directly or default to Risk?
                // Let's assume non-OK text usually implies attention needed, or just pass the text through later.
                // For 'OK'/'RIESGO' binary logic, we'll map to Risk if not OK.
                // But wait, user wants EXACT info. Let's trust the text if it matches our keywords.
                // If it's something random, we might fallback to calculation? No, "Toma la informacion".
                // We'll treat it as valid status if it's not empty.
                if (st.includes('OK')) finalStatus = 'OK';
                else finalStatus = 'EN RIESGO';
            }
        } else {
            // 2. Fallback Calculation (Triple Check)
            // Money > 0 OR Frecuencia > 0 OR Date is Recent
            if (m3_val > 0 || frecuencia > 0 || isRecentDate) {
                finalStatus = 'OK';
            } else {
                finalStatus = 'EN RIESGO';
            }

            // New Users Safety Net for fallback
            if (m1_val === 0 && m2_val === 0 && (m3_val > 0 || frecuencia > 0)) finalStatus = 'OK';
        }

        const processed = {
            id: getValue(['ITEM', 'ID', 'Item', '#']) || (index + 1),
            nombre: getValue(['NOMBRE CON APARTAMENTO', 'Nombre', 'Cliente', 'CLIENTE', 'USUARIO']),
            ciudad: getValue(['CIUDAD', 'Ciudad', 'Location', 'Ubicacion']) || 'Sin Ciudad',
            telefono: getValue(['TELEFONO', 'Telefono', 'Celular', 'Cel', 'Movil']),
            contrato: getValue(['CONTRATO', 'Contrato', 'Ref']),
            ultimaFecha: getValue(['ULTIMA FECHA', 'Fecha', 'Date']) || '-',
            montoUltima: cleanMoney(getValue(['MONTO ULTIMA RECARGA $', 'MONTO ULTIMA RECARGA', 'Monto Ultima', 'Last Amount'])) || (m3_val > 0 ? m3_val : (m2_val > 0 ? m2_val : m1_val)), // Prioritize Sheet value, then calculate
            month1: m1_val,
            month2: m2_val,
            month3: m3_val,
            montoTotal: total,
            frecuencia: frecuencia,
            estado: finalStatus,
            observacion: getValue(['OBSERVACIÓN', 'Observacion', 'Nota', 'Comment'])
        };

        // Debug logging for first 3 records
        if (index < 3) {
            console.log(`📊 Cliente ${index + 1} - ${processed.nombre}:`, {
                Estado: processed.estado,
                'Monto Dic (M3)': m3_val,
                'Frecuencia': frecuencia,
                'Fecha': rawDate,
                'Monto Última': processed.montoUltima,
                'Total': processed.montoTotal
            });
        }

        return processed;
    }).filter((record, index) => {
        const isValid = record.id && record.nombre;
        if (!isValid) {
            console.warn(`⚠️ Registro Filtrado (Fila ${index + 1}):`, {
                Razon: !record.id ? 'Falta ID' : 'Falta Nombre',
                Datos: record
            });
        }
        return isValid;
    });

    // Validar si encontramos Frecuencia (Global warning)
    if (records.length > 0) {
        const sample = records[0];
        // Check if we actually found frequency in the processing loop (we can't easily access local var 'hasExplicitFreq' here, 
        // but we can check if all freqs are 0 and explicitStatus was missing?)
        // Better: assume if we have data we are good, but log for developer.
        console.log(`📊 Validacion Post-Proceso: ${records.length} registros cargados.`);
    }

    return records;
}

// Calculate KPIs
// Calculate KPIs
function calculateKPIs() {
    const records = dashboardData.records;

    // Total Recargas (Sum of 3 months)
    dashboardData.kpis.totalRecargas = records.reduce((sum, record) => {
        return sum + (record.month1 || 0) + (record.month2 || 0) + (record.month3 || 0);
    }, 0);

    // Individual months
    dashboardData.kpis.totalMonth1 = records.reduce((sum, record) => sum + (record.month1 || 0), 0);
    dashboardData.kpis.totalMonth2 = records.reduce((sum, record) => sum + (record.month2 || 0), 0);
    dashboardData.kpis.totalMonth3 = records.reduce((sum, record) => sum + (record.month3 || 0), 0);

    // Clientes OK
    dashboardData.kpis.clientesOK = records.filter(r => r.estado === 'OK').length;

    // Clientes en Riesgo
    dashboardData.kpis.clientesRiesgo = records.filter(r => r.estado === 'EN RIESGO').length;

    // Ciudades Activas
    const ciudades = new Set(records.map(r => r.ciudad).filter(c => c));
    dashboardData.kpis.ciudadesActivas = ciudades.size;
}

// Update Dashboard
function updateDashboard() {
    updateKPICards();
    updateTable();
    updateCharts();
    updateAlerts();
    updateStatusLists();
}

// Helper to animate values
function animateValue(id, start, end, duration, isMoney = false) {
    const obj = document.getElementById(id);
    if (!obj) return;

    const range = end - start;
    let startTime = null;

    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        const current = Math.floor(progress * range + start);

        if (isMoney) {
            obj.textContent = '$' + current.toLocaleString('es-CO');
        } else {
            obj.textContent = current.toLocaleString('es-CO');
        }

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    }

    window.requestAnimationFrame(step);
}

// Update KPI Cards
// Update KPI Cards
function updateKPICards() {
    const kpis = dashboardData.kpis;
    const totalClientes = dashboardData.records.length;
    const labels = dashboardData.monthLabels || ['Mes 1', 'Mes 2', 'Mes 3'];

    // Helper for safe text update
    const safeSetText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
    };

    // Update Month Labels
    safeSetText('month1Label', labels[0]);
    safeSetText('month2Label', labels[1]);
    safeSetText('month3Label', labels[2]);

    // Total Recargas Label
    const recargasLabel = document.querySelector('.kpi-section:nth-of-type(1) .kpi-card:nth-child(1) h3');
    if (recargasLabel) {
        recargasLabel.textContent = `Total Recargas (${labels[0]} - ${labels[2]})`;
    }

    // Total Recargas
    animateValue('totalRecargas', 0, kpis.totalRecargas, 1000, true);
    safeSetText('recargasChange', `${dashboardData.records.length} clientes`);

    // Clientes OK
    safeSetText('clientesOK', kpis.clientesOK);
    const okPercent = totalClientes > 0 ? Math.round((kpis.clientesOK / totalClientes) * 100) : 0;
    safeSetText('clientesOKPercent', `${okPercent}%`);

    // Clientes en Riesgo
    safeSetText('clientesRiesgo', kpis.clientesRiesgo);
    const riesgoPercent = totalClientes > 0 ? Math.round((kpis.clientesRiesgo / totalClientes) * 100) : 0;
    safeSetText('clientesRiesgoPercent', `${riesgoPercent}%`);

    // Ciudades Activas
    animateValue('ciudadesActivas', 0, kpis.ciudadesActivas, 1000, false);
    const ciudades = [...new Set(dashboardData.records.map(r => r.ciudad).filter(c => c))];
    safeSetText('ciudadesList', ciudades.slice(0, 3).join(', '));

    // Individual Months
    animateValue('totalMonth1', 0, kpis.totalMonth1, 1000, true);
    const m1Count = dashboardData.records.filter(r => r.month1 > 0).length;
    safeSetText('month1Clientes', `${m1Count} clientes`);

    animateValue('totalMonth2', 0, kpis.totalMonth2, 1000, true);
    const m2Count = dashboardData.records.filter(r => r.month2 > 0).length;
    safeSetText('month2Clientes', `${m2Count} clientes`);

    animateValue('totalMonth3', 0, kpis.totalMonth3, 1000, true);
    const m3Count = dashboardData.records.filter(r => r.month3 > 0).length;
    safeSetText('month3Clientes', `${m3Count} clientes`);
}

// Animate Value
function animateValue(id, start, end, duration, isCurrency = false) {
    const element = document.getElementById(id);
    if (!element) return; // FIX: Safeguard against null element

    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }

        let displayValue = Math.round(current);
        if (isCurrency) {
            displayValue = '$' + displayValue.toLocaleString('es-CO');
        } else {
            displayValue = displayValue.toLocaleString('es-CO');
        }

        if (element) element.textContent = displayValue;
    }, 16);
}

// Update Table
function updateTable() {
    const tbody = document.getElementById('tableBody');
    tbody.innerHTML = '';

    dashboardData.records.forEach(record => {
        const row = document.createElement('tr');
        row.className = 'clickable-row'; // Add hover effect class
        row.onclick = () => openClientModal(record.id); // Add click event

        let statusClass = '';
        let statusIcon = '';

        const safeStatus = (record.estado || 'EN RIESGO').trim().toUpperCase();

        if (safeStatus === 'OK') {
            statusClass = 'ok';
            statusIcon = '<i data-lucide="check-circle-2" style="width: 16px; height: 16px; margin-right: 6px; vertical-align: text-bottom; stroke-width: 2.5px;"></i>';
        } else {
            // Default to RISK for safety if any mismatch
            statusClass = 'risk';
            statusIcon = '<i data-lucide="alert-triangle" style="width: 16px; height: 16px; margin-right: 6px; vertical-align: text-bottom; stroke-width: 2.5px;"></i>';
        }

        row.innerHTML = `
            <td>${record.id}</td>
            <td>${record.nombre}</td>
            <td>${record.ciudad}</td>
            <td>${record.telefono}</td>
            <td>${record.ultimaFecha}</td>
            <td>$${record.montoUltima.toLocaleString('es-CO')}</td>
            <td>${record.frecuencia}</td>
            <td><span class="status-badge ${statusClass}">${statusIcon}${record.estado}</span></td>
        `;
        tbody.appendChild(row);
    });

    // Refresh icons for the newly added rows
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Filter Table
function filterTable(searchTerm) {
    const tbody = document.getElementById('tableBody');
    const rows = tbody.getElementsByTagName('tr');

    for (let row of rows) {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    }
}

// Filter by Status
function filterByStatus(status) {
    const tbody = document.getElementById('tableBody');
    const rows = tbody.getElementsByTagName('tr');

    for (let row of rows) {
        if (status === 'all') {
            row.style.display = '';
        } else {
            const statusCell = row.querySelector('.status-badge');
            if (statusCell && statusCell.textContent.trim() === status) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        }
    }
}

// Initialize Charts
function initializeCharts() {
    // Ciudad Chart
    const ciudadCtx = document.getElementById('ciudadChart').getContext('2d');

    // Get default options and hide X-axis labels (city names)
    const ciudadOptions = getChartOptions('$');
    if (ciudadOptions.scales && ciudadOptions.scales.x && ciudadOptions.scales.x.ticks) {
        ciudadOptions.scales.x.ticks.display = false;
    }

    ciudadChart = new Chart(ciudadCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Total Recargas ($)',
                data: [],
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderColor: '#3b82f6',
                borderWidth: 2,
                borderRadius: 8
            }]
        },
        options: ciudadOptions
    });

    // Estado Chart
    const estadoCtx = document.getElementById('estadoChart').getContext('2d');
    estadoChart = new Chart(estadoCtx, {
        type: 'doughnut',
        data: {
            labels: ['OK', 'En Riesgo'],
            datasets: [{
                data: [],
                backgroundColor: ['#10b981', '#ef4444'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: getDoughnutOptions()
    });

    // Mensual Chart
    const mensualCtx = document.getElementById('mensualChart').getContext('2d');
    mensualChart = new Chart(mensualCtx, {
        type: 'bar',
        data: {
            labels: ['Mes 1', 'Mes 2', 'Mes 3'],
            datasets: [{
                label: 'Recaudo Mensual',
                data: [],
                backgroundColor: ['#8b5cf6', '#a78bfa', '#c4b5fd'],
                borderRadius: 8,
                borderWidth: 0
            }]
        },
        options: getChartOptions('$')
    });

    // Recargas Chart
    const recargasCtx = document.getElementById('recargasChart').getContext('2d');
    recargasChart = new Chart(recargasCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Monto ($)',
                data: [],
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 6,
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: (() => {
            const opts = getChartOptions('$');
            if (opts.scales && opts.scales.x) {
                opts.scales.x.ticks = { display: false }; // Hide names
            }
            return opts;
        })()
    });
}

// Update Charts
function updateCharts() {
    if (!ciudadChart) {
        initializeCharts();
    }

    const records = dashboardData.records;
    const labels = dashboardData.monthLabels || ['Mes 1', 'Mes 2', 'Mes 3'];

    // Ciudad Chart - Sum of 3 months
    const ciudadData = {};
    records.forEach(record => {
        if (record.ciudad) {
            const total = (record.month1 || 0) + (record.month2 || 0) + (record.month3 || 0);
            ciudadData[record.ciudad] = (ciudadData[record.ciudad] || 0) + total;
        }
    });

    // Sort by value descending (Mayor a Menor)
    const sortedCities = Object.entries(ciudadData)
        .sort(([, a], [, b]) => b - a);

    ciudadChart.data.labels = sortedCities.map(([city]) => city);
    ciudadChart.data.datasets[0].data = sortedCities.map(([, total]) => total);
    ciudadChart.update();

    // Populate City Filter Dropdown (Sorted by Value)
    const cityFilter = document.getElementById('cityFilter');
    const currentSelection = cityFilter.value;

    // Clear options except first
    while (cityFilter.options.length > 1) {
        cityFilter.remove(1);
    }

    sortedCities.forEach(([ciudad]) => {
        const option = document.createElement('option');
        option.value = ciudad;
        option.textContent = ciudad;
        cityFilter.appendChild(option);
    });

    // Restore selection if valid
    if (Object.keys(ciudadData).includes(currentSelection)) {
        cityFilter.value = currentSelection;
        updateCityFilter(currentSelection); // Update display with current selection
    } else {
        updateCityFilter('all'); // Initialize with total
    }

    // Estado Chart
    const estadoOK = records.filter(r => r.estado === 'OK').length;
    const estadoRiesgo = records.filter(r => r.estado === 'EN RIESGO').length;

    estadoChart.data.datasets[0].data = [estadoOK, estadoRiesgo];
    estadoChart.update();

    // Mensual Chart (Data from KPIs)
    const kpis = dashboardData.kpis;
    mensualChart.data.labels = labels; // Dynamic labels
    mensualChart.data.datasets[0].data = [kpis.totalMonth1, kpis.totalMonth2, kpis.totalMonth3];
    mensualChart.update();

    // Recargas Chart - Top 15 clientes
    // Update Title with Current Month
    const currentMonthLabel = dashboardData.monthLabels[2] || 'Mes Actual';
    const topClientsTitle = document.getElementById('topClientsTitle');
    if (topClientsTitle) {
        topClientsTitle.innerHTML = `<i data-lucide="bar-chart-3"></i> Top Clientes por Monto - ${currentMonthLabel}`;
        if (window.lucide) window.lucide.createIcons();
    }

    const topRecargas = records
        .filter(r => r.month3 > 0)
        .sort((a, b) => b.month3 - a.month3)
        .slice(0, 15);

    recargasChart.data.labels = topRecargas.map(r => r.nombre.substring(0, 20) + (r.nombre.length > 20 ? '...' : ''));
    recargasChart.data.datasets[0].data = topRecargas.map(r => r.month3);

    // Reset point styles (remove highlights)
    const defaultPointRadius = 4;
    const defaultPointColor = '#8b5cf6';
    const highlightPointRadius = 10;
    const highlightPointColor = '#10b981'; // Green for highlight

    recargasChart.data.datasets[0].pointRadius = new Array(topRecargas.length).fill(defaultPointRadius);
    recargasChart.data.datasets[0].pointBackgroundColor = new Array(topRecargas.length).fill(defaultPointColor);

    recargasChart.update();

    // Populate Top Clients Selector
    const clientSelect = document.getElementById('topClientsSelect');
    if (clientSelect) {
        // Save current selection to restore if possible
        const currentSelection = clientSelect.value;

        clientSelect.innerHTML = '<option value="">🔍 Buscar/Seleccionar Cliente...</option>';

        topRecargas.forEach((cliente, index) => {
            const option = document.createElement('option');
            option.value = index; // Use index to map directly to chart data
            option.textContent = `${index + 1}. ${cliente.nombre} - $${cliente.montoUltima.toLocaleString('es-CO')} `;
            clientSelect.appendChild(option);
        });

        // Add Event Listener (remove old one first to avoid duplicates if re-run)
        const newSelect = clientSelect.cloneNode(true);
        clientSelect.parentNode.replaceChild(newSelect, clientSelect);

        newSelect.addEventListener('change', function () {
            const selectedIndex = this.value;

            if (selectedIndex === '') {
                // Reset to default
                recargasChart.data.datasets[0].pointRadius = new Array(topRecargas.length).fill(defaultPointRadius);
                recargasChart.data.datasets[0].pointBackgroundColor = new Array(topRecargas.length).fill(defaultPointColor);
                recargasChart.tooltip.setActiveElements([], { x: 0, y: 0 });
            } else {
                const idx = parseInt(selectedIndex);

                // create highlight arrays
                const radii = new Array(topRecargas.length).fill(defaultPointRadius);
                const colors = new Array(topRecargas.length).fill(defaultPointColor); // default purple

                // Set highlight
                radii[idx] = highlightPointRadius;
                colors[idx] = highlightPointColor;

                recargasChart.data.datasets[0].pointRadius = radii;
                recargasChart.data.datasets[0].pointBackgroundColor = colors;

                // Show Tooltip
                const meta = recargasChart.getDatasetMeta(0);
                const rect = recargasChart.canvas.getBoundingClientRect();
                const point = meta.data[idx];

                if (point) {
                    recargasChart.tooltip.setActiveElements([{ datasetIndex: 0, index: idx }], { x: point.x, y: point.y });
                }
            }
            recargasChart.update();
        });
    }
}

// Chart Options
function getChartOptions(prefix = '') {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: true,
                labels: {
                    color: '#cbd5e1',
                    font: { size: 12, weight: '600' }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#cbd5e1',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        let label = context.dataset.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed.y !== null) {
                            label += prefix + context.parsed.y.toLocaleString('es-CO');
                        }
                        return label;
                    }
                }
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: '#334155',
                    drawBorder: false
                },
                ticks: {
                    color: '#94a3b8',
                    callback: function (value) {
                        return prefix + value.toLocaleString('es-CO');
                    }
                }
            },
            x: {
                grid: {
                    display: false
                },
                ticks: {
                    color: '#94a3b8'
                }
            }
        }
    };
}

function getDoughnutOptions() {
    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    color: '#cbd5e1', // Light gray for visibility on dark background
                    padding: 15,
                    font: { size: 12, weight: '600' },
                    generateLabels: function (chart) {
                        const data = chart.data;
                        if (data.labels.length && data.datasets.length) {
                            const dataset = data.datasets[0];
                            const total = dataset.data.reduce((a, b) => a + b, 0);
                            return data.labels.map((label, i) => {
                                const value = dataset.data[i];
                                const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                                return {
                                    text: `${label}: ${value} (${percentage}%)`,
                                    fillStyle: dataset.backgroundColor[i],
                                    fontColor: '#cbd5e1', // Light gray color for text
                                    hidden: false,
                                    index: i
                                };
                            });
                        }
                        return [];
                    }
                }
            },
            tooltip: {
                backgroundColor: '#1e293b',
                titleColor: '#f1f5f9',
                bodyColor: '#cbd5e1',
                borderColor: '#334155',
                borderWidth: 1,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        const label = context.label || '';
                        const value = context.parsed;
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
                        return `${label}: ${value} clientes(${percentage} %)`;
                    }
                }
            }
        }
    };
}

// Update Client Lists by Status (Renamed from updateAlerts for clarity)
function updateStatusLists() {
    // Helper for null checks
    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    // OK Clients List
    const okClientsList = document.getElementById('okClientsList');
    const clientesOK = dashboardData.records.filter(r => r.estado === 'OK');

    if (okClientsList) {
        setText('okCountBadge', clientesOK.length);
        setText('okCount', clientesOK.length); // Also update the main card badge if exists

        if (clientesOK.length === 0) {
            okClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes OK</p>';
        } else {
            okClientsList.innerHTML = '';
            clientesOK.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.style.cursor = 'pointer';
                clientItem.onclick = () => openClientModal(cliente.id);
                // Simplified View: Name only (User Request)
                clientItem.innerHTML = `
                    <div class="client-info">
                        <h4 style="margin: 0; font-size: 0.95rem;">${cliente.nombre}</h4>
                    </div>
                    <div class="client-status ok"><i data-lucide="check-circle-2"></i></div>
                `;
                okClientsList.appendChild(clientItem);
            });
        }
    }

    // Risk Clients List
    const riskClientsList = document.getElementById('riskClientsList');
    const clientesRiesgo = dashboardData.records.filter(r => r.estado === 'EN RIESGO');

    if (riskClientsList) {
        setText('riskCountBadge', clientesRiesgo.length);
        setText('riskCount', clientesRiesgo.length); // Also update the main card badge if exists

        if (clientesRiesgo.length === 0) {
            riskClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes en riesgo 🎉</p>';
        } else {
            riskClientsList.innerHTML = '';
            clientesRiesgo.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.style.cursor = 'pointer';
                clientItem.onclick = () => openClientModal(cliente.id);
                // Simplified View: Name only (User Request)
                clientItem.innerHTML = `
                    <div class="client-info">
                        <h4 style="margin: 0; font-size: 0.95rem;">${cliente.nombre}</h4>
                    </div>
                    <div class="client-status risk"><i data-lucide="alert-triangle"></i></div>
                `;
                riskClientsList.appendChild(clientItem);
            });
        }
    }

    // Re-render icons for dynamic content
    if (window.lucide) {
        lucide.createIcons();
    }
}
// Alias if needed by legacy calls
const updateAlerts = updateStatusLists;

// Refresh Data
function refreshData() {
    loadDataFromCSV();
    updateLastUpdateTime();
}

// Update Last Update Time
function updateLastUpdateTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
    const lastUpdateEl = document.getElementById('lastUpdate');
    if (lastUpdateEl) lastUpdateEl.textContent = timeString;
}

// --- DEBUG TOOL FOR USER ---
function injectDebugButton() {
    const actions = document.querySelector('.table-actions');
    if (actions && !document.getElementById('debugBtn')) {
        const btn = document.createElement('button');
        btn.id = 'debugBtn';
        btn.innerHTML = '🐞 Auditoría';
        btn.className = 'btn-export';
        btn.style.background = '#4b5563';
        btn.style.marginLeft = '10px';
        btn.onclick = showDebugInfo;
        actions.appendChild(btn);
    }
}

function showDebugInfo() {
    if (!dashboardData || !dashboardData.records) {
        alert('No hay datos cargados aún.');
        return;
    }

    const recCount = dashboardData.records.length;
    const firstRec = dashboardData.records[0];
    const source = document.getElementById('dataSourceBadge') ? document.getElementById('dataSourceBadge').textContent : 'Desconocido';

    // Attempt to retrieve raw headers from memory (if we saved them, or just infer from keys of first processed record)
    // improved: we can't easily see raw headers unless we saved them.
    // Let's show what we HAVE processed.

    let info = `📊 REPORTE DE AUDITORÍA\n`;
    info += `--------------------------\n`;
    info += `Fuente: ${source}\n`;
    info += `Total Registros: ${recCount}\n`;
    info += `Hora: ${new Date().toLocaleTimeString()}\n\n`;

    if (recCount > 0) {
        info += `🔎 PRIMER CLIENTE (Ejemplo):\n`;
        info += `Nombre: ${firstRec.nombre}\n`;
        info += `Estado Detectado: "${firstRec.estado}"\n`;
        info += `Monto Dic (M3): $${firstRec.month3}\n`;
        info += `Frecuencia: ${firstRec.frecuencia}\n`;
        info += `Ultima Fecha: ${firstRec.ultimaFecha}\n`;
    } else {
        info += `⚠️ La tabla está vacía.\n`;
    }

    info += `\n❓ ¿Qué hacer?\n`;
    info += `Si el Estado dice "EN RIESGO" pero debería ser "OK", verifica que:\n`;
    info += `1. La columna 'Estado' en Excel diga 'OK'.\n`;
    info += `2. O que tenga pago en Diciembre.\n`;
    info += `3. O que la fecha sea de Diciembre.`;

    alert(info);
}

// Call injection on load/update
injectDebugButton();
// Re-inject periodically in case of redraw
setInterval(injectDebugButton, 2000);

// Export Data
function exportData() {
    const csv = convertToCSV(dashboardData.records);
    downloadCSV(csv, `dashboard - membresias - ${new Date().toISOString().split('T')[0]}.csv`);
    showNotification('ðŸ“¥ Datos exportados correctamente');
}

function convertToCSV(data) {
    const labels = dashboardData.monthLabels || ['Mes 1', 'Mes 2', 'Mes 3'];
    const headers = ['ID', 'Cliente', 'Ciudad', 'Contrato', 'Teléfono', 'Última Fecha', 'Monto Última', labels[2], 'Frecuencia', 'Estado'];

    // Note: Export focuses on the last month (Month 3) for "Diciembre" equivalent
    const rows = data.map(record => [
        record.id,
        record.nombre,
        record.ciudad,
        record.contrato,
        record.telefono,
        record.ultimaFecha,
        record.montoUltima,
        record.month3,
        record.frecuencia,
        record.estado
    ]);

    const csvContent = [
        headers.join(';'), // Use semicolon for Excel in ES-CO/LATAM
        ...rows.map(row => row.map(cell => `"${cell}"`).join(';'))
    ].join('\n');

    return csvContent;
}

// Utility: Download CSV (Keep as it is specific)
function downloadCSV(csv, filename) {
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Update City Filter (Already patched in previous chunk, but kept here for context logic flow)

// Toggle Client List (Collapsible)
let clientListExpanded = true;

function toggleClientList() {
    const content = document.getElementById('clientListContent');
    const icon = document.getElementById('clientListToggleIcon');

    if (!content || !icon) return;

    clientListExpanded = !clientListExpanded;

    if (clientListExpanded) {
        content.style.maxHeight = '500px';
        content.style.overflow = 'auto';
        icon.style.transform = 'rotate(0deg)';
    } else {
        content.style.maxHeight = '0px';
        content.style.overflow = 'hidden';
        icon.style.transform = 'rotate(-90deg)';
    }

    // Refresh icons
    if (window.lucide) {
        lucide.createIcons();
    }
}

// --- Client Detail Modal Logic ---

let clientDetailChartInstance = null;

function openClientModal(clientId) {
    const client = dashboardData.records.find(r => r.id === String(clientId));
    if (!client) return;

    // Helper
    const setText = (id, txt) => { const el = document.getElementById(id); if (el) el.textContent = txt; };

    // Populate Info
    setText('modalClientName', client.nombre);
    setText('modalClientCity', client.ciudad);

    // Status Badge
    const statusEl = document.getElementById('modalClientStatus');
    statusEl.textContent = client.estado;
    statusEl.className = `status-badge ${client.estado === 'OK' ? 'ok' : 'risk'}`;

    // Details
    document.getElementById('modalLastDate').textContent = client.ultimaFecha;
    document.getElementById('modalLastAmount').textContent = '$' + client.montoUltima.toLocaleString('es-CO');
    document.getElementById('modalFreq').textContent = client.frecuencia;
    document.getElementById('modalPhone').textContent = client.telefono;

    // Show Modal
    const modal = document.getElementById('clientModal');
    modal.classList.remove('hidden');
    // Trigger reflow to enable transition
    void modal.offsetWidth;
    modal.classList.add('active');

    // Render Chart
    renderClientChart(client);
}

function closeClientModal() {
    const modal = document.getElementById('clientModal');
    modal.classList.remove('active');
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 300);
}

// Close on click outside
document.getElementById('clientModal').addEventListener('click', function (e) {
    if (e.target === this) {
        closeClientModal();
    }
});

function renderClientChart(client) {
    const ctx = document.getElementById('clientDetailChart').getContext('2d');
    const labels = dashboardData.monthLabels || ['Mes 1', 'Mes 2', 'Mes 3'];

    if (clientDetailChartInstance) {
        clientDetailChartInstance.destroy();
    }

    clientDetailChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Monto Recargas',
                data: [client.month1 || 0, client.month2 || 0, client.month3 || 0],
                backgroundColor: [
                    'rgba(59, 130, 246, 0.7)', // Blue
                    'rgba(16, 185, 129, 0.7)', // Green
                    'rgba(139, 92, 246, 0.7)'  // Purple
                ],
                borderColor: [
                    'rgba(59, 130, 246, 1)',
                    'rgba(16, 185, 129, 1)',
                    'rgba(139, 92, 246, 1)'
                ],
                borderWidth: 1,
                borderRadius: 8,
                barPercentage: 0.6,
                categoryPercentage: 0.8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    top: 10,
                    bottom: 0
                }
            },
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#1e293b',
                    titleColor: '#f1f5f9',
                    bodyColor: '#cbd5e1',
                    callbacks: {
                        label: function (context) {
                            return '$' + context.parsed.y.toLocaleString('es-CO');
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: '#334155' },
                    ticks: {
                        color: '#94a3b8',
                        callback: function (value) {
                            return '$' + value.toLocaleString('es-CO');
                        }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#cbd5e1' }
                }
            }
        }
    });
}
// ===========================================
// Google Sheets UI/Logic Implementation
// ===========================================

/**
 * Open Google Sheets Connection Modal
 */
function openSheetsModal() {
    console.log('Opening Sheets Modal');
    const modal = document.getElementById('sheetsModal');
    if (modal) {
        // Use 'active' class for opacity transition (defined in dashboard.css)
        modal.classList.remove('hidden');
        // Force reflow to ensure transition plays
        void modal.offsetWidth;
        modal.classList.add('active');

        // Auto-focus input
        const input = document.getElementById('sheetUrlInput');
        if (input) setTimeout(() => input.focus(), 100);
    } else {
        console.error('Sheets modal not found!');
        // Fallback: try direct connection if saved
        if (window.GoogleSheetsClient) window.GoogleSheetsClient.connect();
    }
}

/**
 * Close Google Sheets Modal
 */
function closeSheetsModal() {
    const modal = document.getElementById('sheetsModal');
    if (modal) {
        modal.classList.remove('active');
        // Wait for transition to finish before hiding display
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }
}

/**
 * Handle Google Sheets Form Submit
 */
async function handleSheetsConnectionSubmit(event) {
    event.preventDefault();

    const urlInput = document.getElementById('sheetUrlInput');
    const gidInput = document.getElementById('sheetGidInput');
    const url = urlInput.value.trim();
    let gid = gidInput.value.trim();

    if (!url) {
        showNotification('❌ Por favor ingresa una URL válida', 'error');
        return;
    }

    try {
        showLoading(true);
        console.log('Processing Sheets URL:', url);

        // 1. Extract Spreadsheet ID - Improved Regex and Fallbacks
        let spreadsheetId = null;

        // Check for "Published to Web" links (which don't work with this method usually, but let's try to handle or warn)
        if (url.includes('/d/e/')) {
            throw new Error('Por favor usa el enlace de EDICIÓN (de la barra de navegador), no el enlace de "Publicar en la web".');
        }

        // Match standard URL: /d/ID/
        // We use a regex that looks for /d/ followed by a long string of chars
        const idMatch = url.match(/\/d\/([a-zA-Z0-9-_]{15,})/);

        if (idMatch && idMatch[1]) {
            spreadsheetId = idMatch[1];
        } else if (url.includes('spreadsheets/d/')) {
            // Fallback split
            const parts = url.split('spreadsheets/d/');
            if (parts[1]) spreadsheetId = parts[1].split('/')[0].split('?')[0].split('#')[0];
        } else if (url.length > 20 && !url.includes('http') && !url.includes('/')) {
            // Assume user pasted just the raw ID
            spreadsheetId = url;
            console.log('Assuming raw ID input');
        }

        if (!spreadsheetId) {
            console.error('Failed to extract ID from:', url);
            throw new Error('No se encontró el ID en el enlace. Asegúrate de copiar toda la URL de la barra de direcciones.');
        }

        // 2. Extract GID (if part of URL and not manually provided)
        // Supports 'gid=...' and '#gid=...'
        if (!gid) {
            const gidMatch = url.match(/[#&?]gid=([0-9]+)/);
            if (gidMatch && gidMatch[1]) {
                gid = gidMatch[1];
                console.log('Auto-detected GID:', gid);
            }
        }

        // Default GID if missing
        if (!gid) gid = '0';

        console.log('Extracted ID:', spreadsheetId);
        console.log('Extracted GID:', gid);

        // 3. Update Client Configuration
        if (window.GoogleSheetsClient) {
            window.GoogleSheetsClient.spreadsheetId = spreadsheetId;
            window.GoogleSheetsClient.sheetGid = gid;
            window.GoogleSheetsClient.isConnected = false; // Reset to force new connection

            console.log('Attempting connection...');

            // 4. Attempt Connection
            const success = await window.GoogleSheetsClient.connect();

            if (success) {
                // Save Preference
                localStorage.setItem('useGoogleSheets', 'true');
                localStorage.setItem('googleSheetId', spreadsheetId);
                localStorage.setItem('googleSheetGid', gid);

                // Update State
                dashboardData.isConnectedToSheets = true;
                dashboardData.useGoogleSheets = true;
                dashboardData.useRealTimeData = false;

                // Load Data
                await loadDataFromGoogleSheets();

                // Close Modal & Notify
                closeSheetsModal();
                showNotification('✅ Conexión Exitosa con Google Sheets', 'success');
                updateConnectionStatus();
            }
        } else {
            throw new Error('El cliente de Google Sheets no está inicializado.');
        }

    } catch (error) {
        console.error('Sheets Connection Error:', error);

        let msg = error.message;
        if (msg.includes('404')) msg = 'Hoja no encontrada (404). Verifica que el enlace sea correcto.';
        if (msg.includes('CORS') || msg.includes('Network')) msg = 'Error de red. Verifica que la hoja sea PÚBLICA (Cualquier persona con el enlace).';

        showNotification('❌ Error: ' + msg, 'error');
    } finally {
        showLoading(false);
    }
}

// Add auto-fill logic for GID when pasting URL
document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('sheetUrlInput');
    const gidInput = document.getElementById('sheetGidInput');

    if (urlInput && gidInput) {
        urlInput.addEventListener('input', (e) => {
            const val = e.target.value;
            // Try auto-extract GID
            if (val.includes('gid=')) {
                const match = val.match(/gid=([0-9]+)/);
                if (match && match[1]) {
                    gidInput.value = match[1];
                    // Flash effect
                    gidInput.style.backgroundColor = '#10b98133';
                    setTimeout(() => gidInput.style.backgroundColor = '', 500);
                }
            }
        });
    }

    // Restore saved config if available
    const savedId = localStorage.getItem('googleSheetId');
    const savedGid = localStorage.getItem('googleSheetGid');

    if (savedId && window.GoogleSheetsClient) {
        window.GoogleSheetsClient.spreadsheetId = savedId;
        if (savedGid) window.GoogleSheetsClient.sheetGid = savedGid;
    }
});


// Make functions global
window.openSheetsModal = openSheetsModal;
window.closeSheetsModal = closeSheetsModal;
window.handleSheetsConnectionSubmit = handleSheetsConnectionSubmit;
window.loadDataFromCSV = loadDataFromCSV;
window.refreshData = refreshData;

// Global Error Catching for Troubleshooting
window.addEventListener('error', function (event) {
    console.error('Captured Runtime Error:', event.error);
    if (typeof showNotification === 'function') {
        showNotification('⚠️ Error en Dashboard: ' + (event.error?.message || 'Error desconocido'), 'error');
    }
});

// Update Status Lists (OK and Risk)
function updateStatusLists() {
    const okList = document.getElementById('okClientsList');
    const riskList = document.getElementById('riskClientsList');

    if (!okList || !riskList) return;

    okList.innerHTML = '';
    riskList.innerHTML = '';

    dashboardData.records.forEach(record => {
        const isRisk = record.estado === 'EN RIESGO';
        const item = document.createElement('div');
        item.className = 'client-item';
        item.style.cursor = 'pointer';
        item.onclick = () => openClientModal(record.id);

        const statusClass = isRisk ? 'risk' : 'ok';
        const icon = isRisk ? 'alert-circle' : 'check-circle'; // alert-circle for risk (matches header)

        item.innerHTML = `
            <div class="client-info">
                <h4>${record.nombre}</h4>
                ${isRisk ? `<span style="color: #fda4af; font-size: 0.7rem; display: block; margin-top: 4px;">⚠️ Sin recargas en ${dashboardData.monthLabels[2]}</span>` : ''}
            </div>
            <div class="client-status ${statusClass}">
                <i data-lucide="${icon}" style="width: 14px; height: 14px;"></i>
                $${record.month3.toLocaleString('es-CO')}
            </div>
        `;

        if (isRisk) {
            riskList.appendChild(item);
        } else {
            okList.appendChild(item);
        }
    });

    // Update counts
    const okCount = document.getElementById('okCount');
    const riskCount = document.getElementById('riskCount');
    if (okCount) okCount.textContent = dashboardData.kpis.clientesOK;
    if (riskCount) riskCount.textContent = dashboardData.kpis.clientesRiesgo;

    // Initialize Lucide Icons for new items
    if (window.lucide) {
        window.lucide.createIcons();
    }
}
