@echo off
chcp 65001 >nul
title OpoAuxiliar AGE 2026
cd /d "%~dp0"
echo Iniciando OpoAuxiliar AGE 2026...
node servir.mjs
pause
