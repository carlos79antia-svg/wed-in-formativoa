// Update Client Lists by Status
function updateAlerts() {
    // OK Clients List
    const okClientsList = document.getElementById('okClientsList');
    const clientesOK = dashboardData.records.filter(r => r.estado === 'OK');

    if (okClientsList) {
        document.getElementById('okCountBadge').textContent = clientesOK.length;

        if (clientesOK.length === 0) {
            okClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes OK</p>';
        } else {
            okClientsList.innerHTML = '';
            clientesOK.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.innerHTML = `
                    <div class="client-info">
                        <h4>${cliente.nombre}</h4>
                        <p>${cliente.ciudad} • ${cliente.telefono} ${cliente.respuesta ? '• ' + cliente.respuesta : ''}</p>
                    </div>
                    <div class="client-status ok">✅ OK</div>
                `;
                okClientsList.appendChild(clientItem);
            });
        }
    }

    // Risk Clients List
    const riskClientsList = document.getElementById('riskClientsList');
    const clientesRiesgo = dashboardData.records.filter(r => r.estado === 'EN RIESGO');

    if (riskClientsList) {
        document.getElementById('riskCountBadge').textContent = clientesRiesgo.length;

        if (clientesRiesgo.length === 0) {
            riskClientsList.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: 2rem;">No hay clientes en riesgo 🎉</p>';
        } else {
            riskClientsList.innerHTML = '';
            clientesRiesgo.forEach(cliente => {
                const clientItem = document.createElement('div');
                clientItem.className = 'client-item';
                clientItem.innerHTML = `
                    <div class="client-info">
                        <h4>${cliente.nombre}</h4>
                        <p>${cliente.ciudad} • ${cliente.telefono} ${cliente.respuesta ? '• ' + cliente.respuesta : ''}</p>
                    </div>
                    <div class="client-status risk">🚨 EN RIESGO</div>
                `;
                riskClientsList.appendChild(clientItem);
            });
        }
    }
}
