@echo off
chcp 65001 >nul
title BizForge Console
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Chua cai Node.js. Trang tai Node.js LTS mien phi se mo ra; cai xong hay chay lai BizForge.cmd.
  start "" https://nodejs.org/
  pause
  exit /b 1
)
node tools\start\start.mjs %*
if errorlevel 1 pause
