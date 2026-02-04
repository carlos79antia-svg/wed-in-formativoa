@echo off
title REPARANDO HORA DEL SISTEMA...
color 1f
echo ==========================================
echo      REPARACION AUTOMATICA DE HORA
echo ==========================================
echo.
echo 1. Iniciando servicio de hora...
net start w32time
echo.
echo 2. Forzando sincronizacion con internet...
w32tm /resync
echo.
echo ==========================================
if %errorlevel% neq 0 (
    color 4f
    echo [ERROR] No funciono.
    echo POR FAVOR INTENTA:
    echo 1. Clic derecho en este archivo
    echo 2. "Ejecutar como Administrador"
) else (
    color 2f
    echo [EXITO] La hora ha sido corregida.
    echo Ya puedes usar a Laura.
)
echo ==========================================
echo.
pause
