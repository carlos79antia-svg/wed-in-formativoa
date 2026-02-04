
// Mock Data
let dashboardData = { monthLabels: [] };

const clients_raw = [
    { "Name": "Test Client", "Contact": "123", "Location": "-" }
];

const reports_raw = [
    { "Contrato": "IC139", "Cliente": "Test Client", "Serial": "1", "Recarga ($)": "$10,000", "Token": "1", "Fecha": "22/10/2025, 12:00 PM" },
    { "Contrato": "IC153", "Cliente": "Test Client", "Serial": "2", "Recarga ($)": "$10,000", "Token": "2", "Fecha": "17/11/2025, 02:00 PM" },
    { "Contrato": "IC119", "Cliente": "Test Client", "Serial": "3", "Recarga ($)": "$10,000", "Token": "3", "Fecha": "28/12/2025, 02:00 PM" },
    // FUTURE DATE to test window shift
    { "Contrato": "IC999", "Cliente": "Test Client", "Serial": "4", "Recarga ($)": "$10,000", "Token": "4", "Fecha": "15/01/2026, 09:00 AM" }
];

// Functions from dashboard.js
function getLast3Months(reports) {
    if (!reports || reports.length === 0) {
        const now = new Date();
        return getWindowFromDate(now);
    }
    let maxDate = new Date(0);
    reports.forEach(r => {
        const parts = r.Fecha.split(',')[0].split('/');
        if (parts.length === 3) {
            const date = new Date(parts[2], parts[1] - 1, parts[0]);
            if (date > maxDate) maxDate = date;
        }
    });
    return getWindowFromDate(maxDate);
}

function getWindowFromDate(date) {
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const m3Index = date.getMonth();
    const y3 = date.getFullYear();

    let m2Index = m3Index - 1;
    let y2 = y3;
    if (m2Index < 0) { m2Index = 11; y2--; }

    let m1Index = m2Index - 1;
    let y1 = y2;
    if (m1Index < 0) { m1Index = 11; y1--; }

    return [
        { name: months[m1Index], index: m1Index, year: y1, key: 'month1' },
        { name: months[m2Index], index: m2Index, year: y2, key: 'month2' },
        { name: months[m3Index], index: m3Index, year: y3, key: 'month3' }
    ];
}

function generateCSVFromRaw() {
    const windowMonths = getLast3Months(reports_raw);
    const m1 = windowMonths[0];
    const m2 = windowMonths[1];
    const m3 = windowMonths[2];

    dashboardData.monthLabels = [m1.name, m2.name, m3.name];

    const header = `ITEM,NOMBRE CON APARTAMENTO,CIUDAD,TIPO DE CONTRATO,MES DE INFORME,TELEFONO,ULTIMA FECHA DE RECARGA DEL MES,MONTO ULTIMA RECARGA $,${m1.key},${m2.key},${m3.key},MONTO TOTAL MES $,FRECUENCIA DE RECARGA X MES ACTUAL,ESTADO,RESPUESTA,OBSERVACIÓN`;

    // Minimal processing for verification
    console.log("Window Months:", dashboardData.monthLabels);
    console.log("CSV Header:", header);

    // Verify correct months logic for Test Client
    let m1_sum = 0, m2_sum = 0, m3_sum = 0;

    // Reuse filter logic
    reports_raw.forEach(r => {
        const amt = parseFloat(r["Recarga ($)"].replace(/[$,]/g, "").trim());
        const parts = r.Fecha.split(',')[0].split('/');
        const rDate = new Date(parts[2], parts[1] - 1, parts[0]);
        const rMonth = rDate.getMonth();
        const rYear = rDate.getFullYear();

        if (rMonth === m1.index && rYear === m1.year) m1_sum += amt;
        if (rMonth === m2.index && rYear === m2.year) m2_sum += amt;
        if (rMonth === m3.index && rYear === m3.year) m3_sum += amt;
    });

    console.log(`Sums for ${m1.name}/${m2.name}/${m3.name}: ${m1_sum}, ${m2_sum}, ${m3_sum}`);
}

generateCSVFromRaw();
