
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
    { "Contrato": "IC139", "Cliente": "Jorge Luis Alzate Marin", "Serial": "0022000036354", "Recarga ($)": "$8,784.00", "Token": "3763 8573 2994 2325 5803", "Fecha": "22/07/2025, 12:22 PM" },
    { "Contrato": "IC153", "Cliente": "Martha Lucila Forero Gómez", "Serial": "0022000035968", "Recarga ($)": "$13,176.00", "Token": "6702 2191 1154 5505 2956", "Fecha": "17/08/2025, 02:12 PM" },
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "2199 1432 8534 6595 6575", "Fecha": "28/10/2025, 02:25 PM" },
    { "Contrato": "IC169", "Cliente": "Maria Lola Falla Rojas", "Serial": "0022000036545", "Recarga ($)": "$26,352.00", "Token": "6890 5773 5989 1914 1045", "Fecha": "10/11/2025, 12:38 AM" },
    { "Contrato": "IC119", "Cliente": "Heidy Pacheco", "Serial": "0022000036230", "Recarga ($)": "$9,760.00", "Token": "7227 4463 5223 0533 8134", "Fecha": "14/11/2025, 09:21 PM" },
    { "Contrato": "IC106", "Cliente": "Javier Alfredo Rodriguez Barrios", "Serial": "0022000036040", "Recarga ($)": "$28,224.00", "Token": "1913 5375 8603 8031 5337", "Fecha": "29/11/2025, 01:37 PM" }
];

const header = "ITEM,NOMBRE CON APARTAMENTO,CIUDAD,TIPO DE CONTRATO,MES DE INFORME,TELEFONO,ULTIMA FECHA DE RECARGA DEL MES,MONTO ULTIMA RECARGA $,Octubre,NOVIEMBRE 17,DICIEMBRE,MONTO TOTAL MES $,FRECUENCIA DE RECARGA X MES ACTUAL,ESTADO,RESPUESTA,OBSERVACIÓN";

let rows = [header];

clients_raw.forEach((client, i) => {
    const name = client.Name;
    const contact = client.Contact;
    const phone = contact.includes("-") ? contact.split("-").pop().trim() : "";

    const location = client.Location;
    let city = "";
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
    let oct_sum = 0;
    let nov_sum = 0;
    let dec_sum = 0;
    const freq = client_reports.length;

    client_reports.forEach(r => {
        const amt = parseFloat(r["Recarga ($)"].replace(/[$,]/g, "").trim());
        const date_str = r.Fecha;

        if (date_str.includes("/10/")) oct_sum += amt;
        if (date_str.includes("/11/")) nov_sum += amt;
        if (date_str.includes("/07/") || date_str.includes("/08/")) oct_sum += amt; // Mock for older

        last_date = date_str.split(",")[0];
        last_amount = r["Recarga ($)"];
    });

    const total_mes = dec_sum > 0 ? dec_sum : (nov_sum > 0 ? nov_sum : oct_sum);
    const estado = freq > 0 ? "OK" : "EN RIESGO";

    // Format with quotes for names/cities with commas
    const row = `${i + 1},"${name}","${city}",MEMBRESIA,DICIEMBRE,"${phone}","${last_date}","${last_amount}",${oct_sum},${nov_sum},${dec_sum},${total_mes},${freq},"${estado}",,`;
    rows.push(row);
});

console.log(rows.join("\\n"));
