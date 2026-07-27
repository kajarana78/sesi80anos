@echo off
chcp 65001 >nul
title SESI 80 ANOS - INSTALAR
cd /d "%~dp0"

echo ============================================================
echo   SESI 80 ANOS - INSTALACAO
echo ============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo ERRO: Node.js nao encontrado.
  echo Instale o Node.js LTS antes de continuar.
  pause
  exit /b 1
)

call npm install
if errorlevel 1 (
  echo.
  echo ERRO NA INSTALACAO.
  pause
  exit /b 1
)

call npm run build
if errorlevel 1 (
  echo.
  echo ERRO NA COMPILACAO.
  pause
  exit /b 1
)

echo.
echo INSTALACAO CONCLUIDA.
echo Agora execute 02_ENVIAR_GITHUB.bat
echo.
pause
