
const https = require('https');

const publicKey = 'a5e78245-d23d-4451-b419-dc2940cf4234';
const assistantId = '113e33cf-a10d-46a1-a1f3-39fd78b5c4de';

console.log('--- Probando Conexión Vapi API ---');
console.log('Public Key:', publicKey);
console.log('Assistant ID:', assistantId);

const data = JSON.stringify({
    assistantId: assistantId
});

const options = {
    hostname: 'api.vapi.ai',
    path: '/call/web',
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${publicKey}`
    }
};

const req = https.request(options, (res) => {
    console.log(`STATUS: ${res.statusCode}`);

    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
        try {
            const parsed = JSON.parse(body);
            if (res.statusCode === 201) {
                console.log('✅ EXITO: La API devolvió una URL de llamada.');
                console.log('WebCallUrl:', parsed.webCallUrl ? 'OK (Recibido)' : 'Faltante');
            } else {
                console.log('❌ ERROR DE API:');
                console.log(JSON.stringify(parsed, null, 2));
            }
        } catch (e) {
            console.log('Respuesta no JSON:', body);
        }
    });
});

req.on('error', (e) => {
    console.error(`❌ ERROR DE RED: ${e.message}`);
});

req.write(data);
req.end();
