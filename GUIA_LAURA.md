# 🎙️ GUÍA DE USO: LAURA - ASISTENTE DE VOZ

**Estado**: ✅ **FUNCIONANDO CORRECTAMENTE**  
**Fecha de Activación**: 30 de Diciembre de 2025

---

## 🎯 ¿QUÉ PUEDE HACER LAURA?

Laura es tu asistente de voz inteligente que puede responder preguntas sobre el dashboard de Plan Preventivo en tiempo real.

### **Capacidades Principales**

✅ **Análisis Financiero**
- Consultar el total de recargas del trimestre
- Desglosar montos por mes (Octubre, Noviembre, Diciembre)
- Identificar tendencias de crecimiento o decrecimiento

✅ **Estado de Cartera**
- Número de clientes OK vs EN RIESGO
- Identificar clientes prioritarios que necesitan atención
- Listar clientes sin recargas en el mes actual

✅ **Análisis Geográfico**
- Top ciudades por recaudo
- Número de ciudades activas
- Distribución de clientes por ubicación

✅ **Información de Clientes**
- Mejores clientes del mes
- Clientes con mayor frecuencia de recarga
- Detalles de recargas específicas

---

## 💬 EJEMPLOS DE PREGUNTAS

### **Preguntas Financieras**
```
"¿Cuál es el total de recargas del trimestre?"
"¿Cuánto se recaudó en Diciembre?"
"¿Cómo ha sido la evolución mensual?"
"¿Cuál es la diferencia entre Noviembre y Diciembre?"
```

### **Preguntas sobre Clientes**
```
"¿Cuántos clientes están OK?"
"¿Cuántos clientes están en riesgo?"
"¿Quiénes son los mejores clientes del mes?"
"¿Qué clientes necesitan atención urgente?"
```

### **Preguntas Geográficas**
```
"¿Cuáles son las ciudades con más recaudo?"
"¿Cuántas ciudades están activas?"
"¿Cómo está Santa Marta en comparación con otras ciudades?"
```

### **Preguntas de Análisis**
```
"Dame un resumen general del dashboard"
"¿Cuál es el estado actual de la cartera?"
"¿Qué tendencias ves en los datos?"
"¿Hay algún cliente que deba contactar hoy?"
```

---

## 🎨 INDICADORES VISUALES

### **Estados del Botón Flotante**

| Color | Estado | Significado |
|-------|--------|-------------|
| 🟣 Púrpura | Inactivo | Laura está lista para hablar |
| 🟡 Amarillo pulsante | Cargando | Conectando con el servidor |
| 🔴 Rojo | Activo | Laura está escuchando |
| 🔴 Rojo intenso | Hablando | Detectando tu voz |
| 🟠 Naranja | Error | Problema de conexión o micrófono |

### **Animaciones**
- **Pulso suave**: Laura está lista
- **Pulso rápido**: Laura está procesando
- **Escala aumentada**: Detectando tu voz

---

## 🔧 CONFIGURACIÓN ACTUAL

### **Credenciales Vapi**
```javascript
Public Key: a5e78245-d23d-4451-b419-dc2940cf4234
Assistant ID: 113e33cf-a10d-46a1-a1f3-39fd78b5c4de
```

### **Modelo de IA**
- **Proveedor**: OpenAI
- **Modelo**: GPT-4o-mini
- **Idioma**: Español

### **Voz**
- **Proveedor**: ElevenLabs
- **Voz**: Shimmer (voz femenina profesional)

### **Transcripción**
- **Proveedor**: Deepgram
- **Modelo**: Nova-2
- **Idioma**: Español

---

## 🎯 CONTEXTO QUE LAURA CONOCE

Laura tiene acceso en tiempo real a:

### **KPIs Principales**
- Total de recargas del trimestre
- Recargas de Octubre, Noviembre, Diciembre
- Número de clientes OK
- Número de clientes EN RIESGO
- Ciudades activas

### **Datos de Clientes**
- Top 3 ciudades por recaudo
- Top 8 clientes en riesgo prioritarios
- Top 5 mejores clientes del mes
- Montos y frecuencias de recarga

### **Análisis Automático**
- Tendencias mensuales
- Comparaciones entre meses
- Alertas de clientes sin recargas

---

## 🚀 CÓMO USAR LAURA

### **Paso 1: Activar**
1. Hacer clic en el botón flotante púrpura (esquina inferior derecha)
2. Permitir acceso al micrófono si el navegador lo solicita
3. Esperar a que el botón se ponga rojo

### **Paso 2: Hablar**
1. Hablar claramente y a velocidad normal
2. Hacer una pregunta específica
3. Esperar la respuesta de Laura

### **Paso 3: Continuar la Conversación**
- Laura mantiene el contexto de la conversación
- Puedes hacer preguntas de seguimiento
- Para terminar, hacer clic nuevamente en el botón

---

## 🛠️ SOLUCIÓN DE PROBLEMAS

### **Laura no responde**

**Problema**: El botón no cambia de color  
**Solución**:
1. Verificar que el micrófono esté permitido en el navegador
2. Revisar la consola del navegador (F12) para errores
3. Intentar recargar la página

**Problema**: Error de autenticación  
**Solución**:
1. Ir a "Configurar Laura" en el header
2. Verificar que las credenciales sean correctas
3. Guardar nuevamente

### **Micrófono no funciona**

**Problema**: Navegador bloquea el micrófono  
**Solución**:
1. Hacer clic en el icono de candado en la barra de direcciones
2. Permitir el acceso al micrófono
3. Recargar la página

**Problema**: Protocolo file://  
**Solución**:
- Usar un servidor local (Python, Node.js, Live Server)
- Los navegadores bloquean el micrófono en archivos locales por seguridad

### **Laura da respuestas incorrectas**

**Problema**: Datos desactualizados  
**Solución**:
1. Hacer clic en "Actualizar Datos" en el header
2. Verificar que Google Sheets esté conectado
3. Recargar el dashboard

---

## 💡 CONSEJOS Y MEJORES PRÁCTICAS

### **Para Mejores Resultados**

✅ **Hablar claramente**: Pronunciar bien las palabras  
✅ **Preguntas específicas**: "¿Cuánto se recaudó en Diciembre?" en vez de "¿Cómo va todo?"  
✅ **Usar nombres exactos**: "Santa Marta" en vez de "la ciudad de la costa"  
✅ **Contexto gradual**: Empezar con preguntas generales, luego específicas  

### **Ejemplos de Conversación Efectiva**

**Conversación 1: Análisis General**
```
Usuario: "Hola Laura, dame un resumen del dashboard"
Laura: [Responde con KPIs principales]
Usuario: "¿Y cómo está Diciembre comparado con Noviembre?"
Laura: [Compara los dos meses]
Usuario: "¿Qué clientes están en riesgo?"
Laura: [Lista clientes prioritarios]
```

**Conversación 2: Análisis por Ciudad**
```
Usuario: "¿Cuáles son las ciudades con más recaudo?"
Laura: [Lista top 3 ciudades]
Usuario: "¿Cuánto tiene Santa Marta?"
Laura: [Detalle de Santa Marta]
Usuario: "¿Hay clientes en riesgo en esa ciudad?"
Laura: [Filtra por ciudad]
```

---

## 🔐 PRIVACIDAD Y SEGURIDAD

### **¿Qué datos se envían?**
- Solo el contexto del dashboard (KPIs, totales, listas)
- NO se envían datos personales sensibles
- NO se graban conversaciones permanentemente

### **¿Dónde se procesan los datos?**
- Vapi (servidor de voz)
- OpenAI (procesamiento de lenguaje)
- Deepgram (transcripción de voz)
- ElevenLabs (síntesis de voz)

### **Recomendaciones**
- 🔒 No compartir información confidencial con Laura
- 🔒 Usar en entorno seguro (HTTPS en producción)
- 🔒 Rotar credenciales periódicamente

---

## 📊 DATOS QUE LAURA ACTUALIZA AUTOMÁTICAMENTE

Cada vez que activas a Laura, ella obtiene:

```javascript
- Total de recargas del trimestre
- Desglose por mes (Octubre, Noviembre, Diciembre)
- Número de clientes OK y EN RIESGO
- Ciudades activas
- Top 3 ciudades por recaudo
- Top 8 clientes en riesgo
- Top 5 mejores clientes del mes
```

**Frecuencia de actualización**: En tiempo real (cada vez que hablas con Laura)

---

## 🎓 CASOS DE USO REALES

### **Caso 1: Reunión Matutina**
```
"Laura, dame el resumen del día"
→ Obtienes KPIs actualizados para tu reunión
```

### **Caso 2: Seguimiento de Clientes**
```
"¿Qué clientes debo contactar hoy?"
→ Laura lista los clientes en riesgo prioritarios
```

### **Caso 3: Análisis de Tendencias**
```
"¿Cómo ha sido la evolución de los últimos 3 meses?"
→ Laura compara Octubre, Noviembre y Diciembre
```

### **Caso 4: Reportes Rápidos**
```
"¿Cuánto llevamos recaudado este mes?"
→ Respuesta inmediata sin buscar en el dashboard
```

---

## 🔄 ACTUALIZACIONES FUTURAS

### **Mejoras Planificadas**
- 📅 Consultas por rango de fechas personalizado
- 📧 Envío de reportes por email mediante voz
- 📱 Notificaciones proactivas de clientes en riesgo
- 🌐 Soporte multiidioma (Inglés)
- 📊 Generación de gráficos por comando de voz

---

## 📞 SOPORTE

### **Si Laura no funciona correctamente:**

1. **Revisar consola del navegador** (F12)
2. **Verificar credenciales** en "Configurar Laura"
3. **Comprobar permisos de micrófono**
4. **Recargar la página**

### **Archivos de referencia:**
- `vapi-client.js` - Código del cliente
- `dashboard.html` - Integración en el dashboard
- `REVISION_FINAL.md` - Documentación completa

---

## ✅ CHECKLIST DE VERIFICACIÓN

- [x] Laura responde a preguntas
- [x] Botón flotante cambia de color
- [x] Micrófono funciona correctamente
- [x] Datos del dashboard se inyectan en tiempo real
- [x] Respuestas son precisas y en español
- [x] Voz es clara y profesional

---

## 🎉 ¡FELICIDADES!

Laura está completamente funcional y lista para ayudarte a gestionar tu cartera de clientes de forma más eficiente.

**Próximo paso**: ¡Empieza a hablar con Laura y descubre todo lo que puede hacer por ti!

---

*Última actualización: 30 de Diciembre de 2025, 11:22 AM*
