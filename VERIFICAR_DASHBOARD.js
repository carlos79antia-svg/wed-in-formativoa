# VERIFICACIÓN RÁPIDA DEL DASHBOARD
# Ejecuta este script en la consola del navegador(F12 > Console)

console.clear();
console.log('%c=== VERIFICACIÓN DASHBOARD ===', 'color: #00ff00; font-size: 16px; font-weight: bold');

// 1. Verificar labels de meses
const labels = window.dashboardData?.monthLabels || [];
console.log('📅 Meses configurados:', labels);
console.log('   ✓ Esperado: ["Noviembre", "Diciembre", "Enero"]');
console.log('   ✓ Actual:', JSON.stringify(labels));

// 2. Verificar datos de enero
const records = window.dashboardData?.records || [];
const januaryRecords = records.filter(r => r.month3 > 0);
console.log('\n💰 Registros con datos de Enero:', januaryRecords.length);
console.log('   Clientes con recarga en Enero:');
januaryRecords.forEach(r => {
    console.log(`   - ${r.nombre}: $${r.month3.toLocaleString()}`);
});

// 3. Verificar frecuencias
console.log('\n🔄 Frecuencias de recarga:');
records.slice(0, 5).forEach(r => {
    console.log(`   - ${r.nombre}: ${r.frecuencia} recargas`);
});

// 4. Verificar versión del script
const scriptTag = document.querySelector('script[src*="dashboard.js"]');
console.log('\n📦 Versión del script:', scriptTag?.src || 'No encontrado');

// 5. Resultado
const isUpdated = labels[0] === 'Noviembre' && labels[2] === 'Enero' && januaryRecords.length > 0;
console.log('\n' + (isUpdated ? '✅ DASHBOARD ACTUALIZADO CORRECTAMENTE' : '❌ DASHBOARD NO ACTUALIZADO - LIMPIA EL CACHÉ'));

console.log('%c=== FIN VERIFICACIÓN ===', 'color: #00ff00; font-size: 16px; font-weight: bold');
