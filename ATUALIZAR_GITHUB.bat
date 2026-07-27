@echo off
chcp 65001 >nul
title SESI 80 ANOS - ATUALIZAR
cd /d "%~dp0"

echo ============================================================
echo   SESI 80 ANOS - ATUALIZAR GITHUB
echo ============================================================
echo.

if not exist ".git" (
  echo ERRO: extraia este pacote dentro de C:\SESI80ANOS
  pause
  exit /b 1
)

git add app ATUALIZAR_GITHUB.bat
git diff --cached --quiet
if not errorlevel 1 (
  echo Nenhuma alteracao nova encontrada.
  pause
  exit /b 0
)

git commit -m "Etapa 2 - tela de cadastro"
if errorlevel 1 (
  echo ERRO AO CRIAR A ATUALIZACAO.
  pause
  exit /b 1
)

git push origin main
if errorlevel 1 (
  echo ERRO AO ENVIAR PARA O GITHUB.
  pause
  exit /b 1
)

echo.
echo ATUALIZACAO ENVIADA COM SUCESSO.
echo A Vercel publicara automaticamente.
pause
