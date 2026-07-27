@echo off
chcp 65001 >nul
title SESI 80 ANOS - ENVIAR AO GITHUB
cd /d "%~dp0"

set "REPO=https://github.com/kajarana78/sesi80anos.git"

echo ============================================================
echo   ENVIAR PROJETO AO GITHUB
echo ============================================================
echo.
echo Repositorio:
echo %REPO%
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo ERRO: Git nao encontrado.
  echo Instale o Git for Windows e tente novamente.
  pause
  exit /b 1
)

if not exist ".git" (
  git init
)

git branch -M main

git remote remove origin >nul 2>nul
git remote add origin %REPO%

echo Baixando o README que ja existe no GitHub...
git fetch origin main
if errorlevel 1 (
  echo.
  echo ERRO AO ACESSAR O GITHUB.
  echo Confirme o login do GitHub no navegador.
  pause
  exit /b 1
)

git checkout -B main origin/main
if errorlevel 1 (
  echo.
  echo ERRO AO PREPARAR A PASTA LOCAL.
  pause
  exit /b 1
)

echo Adicionando os arquivos do projeto...
git add .

git diff --cached --quiet
if not errorlevel 1 (
  echo.
  echo Nenhuma alteracao nova para enviar.
  pause
  exit /b 0
)

git commit -m "Base inicial do SESI 80 Anos"
if errorlevel 1 (
  echo.
  echo Se o Git pedir nome e email, execute:
  echo git config --global user.name "Seu Nome"
  echo git config --global user.email "seu@email.com"
  echo.
  pause
  exit /b 1
)

git push -u origin main
if errorlevel 1 (
  echo.
  echo ERRO AO ENVIAR.
  echo O GitHub pode abrir uma janela pedindo autorizacao.
  pause
  exit /b 1
)

echo.
echo ============================================================
echo   PROJETO ENVIADO COM SUCESSO
echo ============================================================
echo.
echo Agora abra o GitHub e atualize a pagina do repositorio.
echo.
pause
