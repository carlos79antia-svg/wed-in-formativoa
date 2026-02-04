@echo off
title SERVIDOR LAURA
cls
echo.
echo ==================================================
echo    ABRIENDO iCONTROL + LAURA (SIN PYTHON)
echo ==================================================
echo.
echo 1. Se abrira una ventana de PowerShell (azul).
echo 2. NO la cierres mientras uses el programa.
echo 3. El navegador se abrira solo.
echo.
echo Presiona una tecla para empezar...
pause > nul

powershell -ExecutionPolicy Bypass -File "SOLUCION_DIRECTA.ps1"

pause
