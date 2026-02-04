@echo off
echo ========================================
echo   ABRIENDO DASHBOARD INTEGRADO (BUNDLED)
echo ========================================
echo.
echo Esto abrira una version especial 'dashboard_bundled.html'
echo que tiene TODO el codigo dentro, para evitar problemas de cache.
echo.

REM Matar procesos previos para asegurar puerto limpio
taskkill /F /IM python.exe 2>nul

REM Iniciar server rapido
start python -m http.server 8000
timeout /t 2 /nobreak >nul

REM Abrir navegador
start http://localhost:8000/dashboard_bundled.html

pause
