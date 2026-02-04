
// ========================================
// API Connection Helper Functions
// ========================================

/**
 * Try to auto-connect using token from localStorage
 */
function tryAutoConnect() {
    try {
        const token = window.iControlAPI.getTokenFromLocalStorage();
        if (token) {
            window.iControlAPI.connect(token);
            dashboardData.isConnectedToAPI = true;
            dashboardData.useRealTimeData = true;
            console.log('✅ Auto-conectado a iControl API');
            updateConnectionStatus();
        }
    } catch (error) {
        console.warn('No se pudo auto-conectar:', error);
    }
}

/**
 * Manual connection with user-provided token
 */
function connectToAPI(token) {
    try {
        if (!token || token.trim() === '') {
            showNotification('⚠️ Por favor ingresa un token válido', 'warning');
            return;
        }

        window.iControlAPI.connect(token);
        dashboardData.isConnectedToAPI = true;
        dashboardData.useRealTimeData = true;

        showNotification('✅ Conectado a iControl API', 'success');
        updateConnectionStatus();

        // Reload data immediately
        loadDataFromCSV();

    } catch (error) {
        console.error('Error conectando a API:', error);
        showNotification('❌ Error al conectar: ' + error.message, 'error');
        dashboardData.isConnectedToAPI = false;
        dashboardData.useRealTimeData = false;
        updateConnectionStatus();
    }
}

/**
 * Disconnect from API
 */
function disconnectFromAPI() {
    dashboardData.isConnectedToAPI = false;
    dashboardData.useRealTimeData = false;
    window.iControlAPI.isConnected = false;
    window.iControlAPI.token = null;

    showNotification('🔌 Desconectado de iControl API', 'info');
    updateConnectionStatus();

    // Reload with sample data
    loadDataFromCSV();
}

/**
 * Toggle between real-time and sample data
 */
function toggleDataSource() {
    if (!window.iControlAPI || !window.iControlAPI.isConnected) {
        showNotification('⚠️ Primero debes conectarte a la API', 'warning');
        return;
    }

    dashboardData.useRealTimeData = !dashboardData.useRealTimeData;
    updateConnectionStatus();
    loadDataFromCSV();
}

/**
 * Update connection status UI
 */
function updateConnectionStatus() {
    const statusEl = document.getElementById('connectionStatus');
    const toggleBtn = document.getElementById('toggleDataSource');

    if (!statusEl) return;

    // Priority: Google Sheets > API > Sample Data
    if (dashboardData.useGoogleSheets && dashboardData.isConnectedToSheets) {
        statusEl.innerHTML = '<span class="status-dot connected"></span> Google Sheets';
        statusEl.className = 'connection-status connected';
        if (toggleBtn) toggleBtn.textContent = '📊 Usar Datos de Ejemplo';
    } else if (dashboardData.useRealTimeData && dashboardData.isConnectedToAPI) {
        statusEl.innerHTML = '<span class="status-dot connected"></span> Datos en Vivo';
        statusEl.className = 'connection-status connected';
        if (toggleBtn) toggleBtn.textContent = '📊 Usar Datos de Ejemplo';
    } else {
        statusEl.innerHTML = '<span class="status-dot disconnected"></span> Datos de Ejemplo';
        statusEl.className = 'connection-status disconnected';
        if (toggleBtn) toggleBtn.textContent = '📡 Usar Datos en Vivo';
    }
}

/**
 * Show connection modal
 */
function showConnectionModal() {
    const modal = document.getElementById('connectionModal');
    if (modal) {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('active'), 10);
    }
}

/**
 * Close connection modal
 */
function closeConnectionModal() {
    const modal = document.getElementById('connectionModal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => modal.classList.add('hidden'), 300);
    }
}

/**
 * Handle connection form submission
 */
function handleConnectionSubmit(event) {
    event.preventDefault();
    const tokenInput = document.getElementById('apiTokenInput');
    const token = tokenInput.value.trim();

    if (token) {
        connectToAPI(token);
        closeConnectionModal();
        tokenInput.value = '';
    }
}

// ========================================
// Google Sheets Connection Helper Functions
// ========================================

/**
 * Connect to Google Sheets
 */
async function connectToGoogleSheets() {
    try {
        if (!window.GoogleSheetsClient) {
            showNotification('❌ Google Sheets Client no está cargado', 'error');
            return;
        }

        showLoading(true);
        await window.GoogleSheetsClient.connect();

        dashboardData.isConnectedToSheets = true;
        dashboardData.useGoogleSheets = true;

        // Disable other sources
        dashboardData.useRealTimeData = false;

        showNotification('✅ Conectado a Google Sheets', 'success');
        updateConnectionStatus();

        // Save state
        localStorage.setItem('useGoogleSheets', 'true');

        // Reload data immediately
        await loadDataFromCSV();
        showLoading(false);

    } catch (error) {
        console.error('Error conectando a Google Sheets:', error);
        showNotification('❌ Error al conectar: ' + error.message, 'error');
        dashboardData.isConnectedToSheets = false;
        dashboardData.useGoogleSheets = false;
        updateConnectionStatus();
        showLoading(false);
    }
}

/**
 * Disconnect from Google Sheets
 */
function disconnectFromGoogleSheets() {
    if (window.GoogleSheetsClient) {
        window.GoogleSheetsClient.disconnect();
    }

    dashboardData.isConnectedToSheets = false;
    dashboardData.useGoogleSheets = false;

    showNotification('🔌 Desconectado de Google Sheets', 'info');

    // Clear state
    localStorage.removeItem('useGoogleSheets');

    updateConnectionStatus();

    // Reload with sample data
    loadDataFromCSV();
}

// ========================================
// Utility Functions (if not already present)
// ========================================

/**
 * Show loading overlay
 */
function showLoading(show) {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = show ? 'flex' : 'none';
    }
}

/**
 * Show notification
 */
// Consolidated Notification Utility
function showNotification(message, type = 'success') {
    console.log(`[${type.toUpperCase()}] ${message}`);

    // Clean up old notifications
    const oldNotifications = document.querySelectorAll('.notification-box');
    oldNotifications.forEach(n => n.remove());

    const notification = document.createElement('div');
    notification.className = 'notification-box';
    notification.textContent = message;

    const bgColor = type === 'success' || type === 'info'
        ? 'linear-gradient(135deg, #10b981, #059669)'
        : (type === 'warning' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #ef4444, #b91c1c)');

    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
        pointer-events: none;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s ease-out';
        setTimeout(() => notification.remove(), 500);
    }, 4000);
}

/**
 * Update last update time
 */
function updateLastUpdateTime() {
    const lastUpdateEl = document.getElementById('lastUpdate');
    if (lastUpdateEl) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('es-CO', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        lastUpdateEl.textContent = timeString;
    }
}

/**
 * Refresh data manually
 */
// Track last refresh click for "Hard Reload" feature
let lastRefreshClick = 0;
function refreshData() {
    const now = Date.now();
    if (now - lastRefreshClick < 2000) {
        // Double click within 2s -> Hard Reload
        showNotification('🔄 Recargando página y limpiando caché...', 'info');
        setTimeout(() => window.location.reload(true), 500);
        return;
    }
    lastRefreshClick = now;

    showNotification('🔄 Sincronizando datos...', 'info');
    if (typeof loadDataFromCSV === 'function') {
        loadDataFromCSV();
    }
    if (typeof updateLastUpdateTime === 'function') {
        updateLastUpdateTime();
    }
}

/**
 * Update city filter display
 */
function updateCityFilter(city) {
    const displayEl = document.getElementById('cityTotalDisplay');
    if (!displayEl) return;

    const records = dashboardData.records;

    if (city === 'all') {
        const total = records.reduce((sum, r) => {
            return sum + (r.month1 || 0) + (r.month2 || 0) + (r.month3 || 0);
        }, 0);
        displayEl.textContent = `Total: $${total.toLocaleString('es-CO')}`;
    } else {
        const cityRecords = records.filter(r => r.ciudad === city);
        const total = cityRecords.reduce((sum, r) => {
            return sum + (r.month1 || 0) + (r.month2 || 0) + (r.month3 || 0);
        }, 0);
        displayEl.textContent = `${city}: $${total.toLocaleString('es-CO')}`;
    }
}

/**
 * Export data to CSV
 */
function exportData() {
    const csvContent = convertToCSV(dashboardData.records);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', `icontrol_dashboard_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification('✅ Datos exportados correctamente', 'success');
}

/**
 * Convert records to CSV format
 */
function convertToCSV(records) {
    const labels = dashboardData.monthLabels || ['Mes 1', 'Mes 2', 'Mes 3'];
    const headers = [
        'ID', 'Cliente', 'Ciudad', 'Teléfono', 'Última Recarga',
        'Monto Última', labels[0], labels[1], labels[2],
        'Total', 'Frecuencia', 'Estado'
    ];

    const rows = records.map(r => [
        r.id,
        `"${r.nombre}"`,
        r.ciudad,
        r.telefono,
        r.ultimaFecha,
        r.montoUltima,
        r.month1 || 0,
        r.month2 || 0,
        r.month3 || 0,
        r.montoTotal || 0,
        r.frecuencia,
        r.estado
    ]);

    return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
