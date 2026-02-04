const clients_raw = [
    { "Name": "JAIRO ERNESTO BERNAL MUNERA", "Contact": "mitlos_mayo@hotmail.com - 301 3462449", "Location": "-" },
    { "Name": "CESAR AUGUSTO OBREGÓN RODRIGUEZ", "Contact": "cesarobregon655@yahoo.com - 3148635645", "Location": "-" },
];

const reports_raw = [
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "22/07/2025, 12:22 PM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "17/08/2025, 02:12 PM" },
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "2199 1432 8534 6595 6575", "Fecha": "28/10/2025, 02:25 PM" }
];

// Mock dashboardData
let dashboardData = { monthLabels: [] };

function generateCSVFromRaw() {
    // FIXED MONTHS: Octubre, Noviembre, Diciembre 2025 (AS UPDATED)
    const m1 = { name: 'Octubre', index: 9, year: 2025, key: 'month1' };
    const m2 = { name: 'Noviembre', index: 10, year: 2025, key: 'month2' };
    const m3 = { name: 'Diciembre', index: 11, year: 2025, key: 'month3' };

    dashboardData.monthLabels = [m1.name, m2.name, m3.name];

    // Simulate filtering for Heidy (index 9 in sample code, but 2 here)
    const client = { "Name": "Heidy Pacheco", "Contact": "zaideraminradatovio@gmail.com - 3122967523", "Location": "-" };
    const name = client.Name;

    const client_reports = reports_raw.filter(r =>
        r.Cliente.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(r.Cliente.toLowerCase())
    );

    const window_reports = client_reports.filter(r => {
        const parts = r.Fecha.split(',')[0].split('/');
        if (parts.length < 3) return false;
        const rDate = new Date(parts[2], parts[1] - 1, parts[0]);
        const rMonth = rDate.getMonth();
        const rYear = rDate.getFullYear();

        return (rMonth === m1.index && rYear === m1.year) ||
            (rMonth === m2.index && rYear === m2.year) ||
            (rMonth === m3.index && rYear === m3.year);
    });

    console.log(`Reports found for filtered window (Oct-Dec 2025): ${window_reports.length}`);
    window_reports.forEach(r => console.log(` - Report Date: ${r.Fecha}`));

    if (window_reports.length > 0) {
        console.log("SUCCESS: Data found for 2025!");
    } else {
        console.error("FAILURE: No data found for 2025.");
    }
}

generateCSVFromRaw();
