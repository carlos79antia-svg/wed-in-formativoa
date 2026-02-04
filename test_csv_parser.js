
// Test script for CSV Parsing
const fs = require('fs');

// Mock implementation of current dashboard.js parser
function parseCSV_Current(csvText) {
    if (!csvText) return [];

    // THE BUG: Splitting by newline ignores quotes
    let lines = csvText.split(/\r?\n/).filter(line => line.trim() !== '');

    // ... (rest of matching logic)
    const separator = ',';
    const headers = parseCSVLine(lines[0], separator);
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

function parseCSVLine(line, separator = ',') {
    const values = [];
    let current = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') inQuotes = !inQuotes;
        else if (char === separator && !inQuotes) {
            values.push(current);
            current = '';
        } else current += char;
    }
    values.push(current);
    return values;
}

// Robust Parser (The Fix)
function parseCSV_Robust(text) {
    if (!text) return [];

    const rows = [];
    let currentRow = [];
    let currentVal = '';
    let inQuotes = false;

    // Normalize newlines
    text = text.replace(/\r\n/g, '\n').replace(/\r/g, '\n');

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const nextChar = text[i + 1];

        if (char === '"') {
            if (inQuotes && nextChar === '"') {
                // Escaped quote
                currentVal += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === ',' && !inQuotes) {
            currentRow.push(currentVal);
            currentVal = '';
        } else if (char === '\n' && !inQuotes) {
            currentRow.push(currentVal);
            if (currentRow.length > 0) rows.push(currentRow);
            currentRow = [];
            currentVal = '';
        } else {
            currentVal += char;
        }
    }
    if (currentVal || currentRow.length > 0) {
        currentRow.push(currentVal);
        rows.push(currentRow);
    }

    // Convert to objects
    if (rows.length < 1) return [];
    const headers = rows[0].map(h => h.trim());
    return rows.slice(1).map(values => {
        const row = {};
        headers.forEach((h, idx) => {
            row[h] = values[idx] || '';
        });
        return row;
    });
}

// TEST CASE: Newline in quoted field
const csvWithNewline = `ID,Nombre,Observacion,Estado
1,Juan Pérez,"Todo bien
con salto de linea",OK
2,Maria,Normal,OK`;

console.log("--- TEST: CURRENT PARSER ---");
const resultCurrent = parseCSV_Current(csvWithNewline);
console.log(JSON.stringify(resultCurrent, null, 2));

console.log("\n--- TEST: ROBUST PARSER ---");
const resultRobust = parseCSV_Robust(csvWithNewline);
console.log(JSON.stringify(resultRobust, null, 2));

if (resultCurrent.length > 2) {
    console.log("\n❌ FALLO DETECTADO: El parser actual dividió la fila en 2 por el salto de línea.");
} else if (resultCurrent[0].Observacion.includes('salto de linea')) {
    console.log("\n✅ El parser actual funcionó (Inesperado si lógica es split).");
} else {
    console.log("\n❌ El parser actual falló de otra forma.");
}
