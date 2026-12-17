@echo off
chcp 65001 >nul
cd /d "%~dp0"
node tools\start\start.mjs --update %*
if errorlevel 1 pause
