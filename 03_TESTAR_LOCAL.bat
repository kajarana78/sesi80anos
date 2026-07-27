@echo off
chcp 65001 >nul
title SESI 80 ANOS - TESTE LOCAL
cd /d "%~dp0"
start "" cmd /c "timeout /t 4 >nul & start http://localhost:3000"
call npm run dev
pause
