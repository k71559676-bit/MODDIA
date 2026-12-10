@echo off
cd /d "%~dp0"
where node >nul 2>nul || (echo Instala Node.js 22 LTS desde nodejs.org & pause & exit /b 1)
if not exist .env copy .env.example .env >nul
start "" http://localhost:3000
node --env-file=.env server.mjs
pause
