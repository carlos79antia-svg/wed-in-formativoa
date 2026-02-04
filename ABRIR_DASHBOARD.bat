@echo off
echo ========================================
echo    ABRIENDO DASHBOARD (LIMPIO)
echo ========================================
echo.

REM Cerrar Chrome/Edge si está abierto
taskkill /F /IM chrome.exe 2>nul
taskkill /F /IM msedge.exe 2>nul
timeout /t 2 /nobreak >nul

echo Abriendo navegador en modo incognito...
echo.

REM Intentar abrir en Chrome incognito
start chrome --incognito "http://localhost:56389/dashboard.html" 2>nul

REM Si Chrome no funciona, intentar Edge
if errorlevel 1 (
    start msedge --inprivate "http://localhost:56389/dashboard.html"
)

echo.
echo Dashboard abierto en modo incognito (sin cache)
echo.
pause
