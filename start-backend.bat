@echo off
cd /d "%~dp0"
echo Starting EcoGestion Academy backend...
echo.
node backend\server.js
echo.
echo Backend stopped. Press any key to close.
pause >nul
