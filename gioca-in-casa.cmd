@echo off
chcp 65001 >nul
title Regno 64 in casa
cd /d "%~dp0server"
if not exist node_modules call npm install
echo Lascia aperta questa finestra mentre giocate. Se Windows lo chiede, consenti l'accesso alle reti private.
echo.
node casa.mjs
pause
