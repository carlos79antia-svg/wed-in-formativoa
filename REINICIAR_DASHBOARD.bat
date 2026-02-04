@echo off
echo ========================================
echo    REINICIAR DASHBOARD - LIMPIEZA TOTAL
echo ========================================
echo.
echo Este script va a:
echo 1. Detener cualquier servidor activo
echo 2. Limpiar cache del navegador
echo 3. Reiniciar el servidor en puerto 8000
echo.
pause

REM Matar procesos de Python/HTTP
taskkill /F /IM python.exe 2>nul
taskkill /F /IM pythonw.exe 2>nul

echo.
echo [OK] Servidores detenidos
echo.
echo Ahora ejecuta estos pasos:
echo.
echo 1. Cierra TODAS las pestañas del dashboard en tu navegador
echo 2. Presiona Ctrl+Shift+Delete en el navegador
echo 3. Selecciona "Imágenes y archivos en caché"
echo 4. Haz clic en "Borrar datos"
echo 5. Ejecuta: iniciar_servidor.ps1
echo 6. Abre: http://localhost:8000/dashboard.html
echo.
pause
