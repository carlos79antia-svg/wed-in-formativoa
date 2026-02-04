// Quick diagnostic script to check if dashboard.js is loading correctly
console.log('=== DASHBOARD DIAGNOSTIC ===');
console.log('Current Date:', new Date().toLocaleString());
console.log('Dashboard Data Object:', window.dashboardData);
console.log('Month Labels:', window.dashboardData?.monthLabels);
console.log('Records Count:', window.dashboardData?.records?.length);
console.log('First Record:', window.dashboardData?.records?.[0]);

// Check if the new data is present
const hasJanuaryData = window.dashboardData?.records?.some(r => r.month3 > 0);
console.log('Has January 2026 Data:', hasJanuaryData);

// Check script version
const scripts = Array.from(document.querySelectorAll('script[src*="dashboard.js"]'));
console.log('Dashboard.js Scripts:', scripts.map(s => s.src));

console.log('=== END DIAGNOSTIC ===');
