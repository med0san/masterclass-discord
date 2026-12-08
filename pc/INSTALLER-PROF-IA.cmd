@echo off
setlocal
title Installation du Prof IA - Masterclass
cd /d "%~dp0"
echo.
echo  ==== Prof IA Masterclass : installation ====
echo.
echo  [1/4] Ollama (le moteur d'IA qui tourne sur ce PC)...
set "OLLAMA_EXE=%LOCALAPPDATA%\Programs\Ollama\ollama.exe"
if exist "%OLLAMA_EXE%" goto have_ollama
where winget >nul 2>nul
if %errorlevel%==0 winget install --id Ollama.Ollama -e --silent --accept-source-agreements --accept-package-agreements
if exist "%OLLAMA_EXE%" goto have_ollama
echo  Telechargement direct depuis ollama.com...
curl.exe -L --fail -o "%TEMP%\OllamaSetup.exe" "https://ollama.com/download/OllamaSetup.exe"
if errorlevel 1 goto fail
"%TEMP%\OllamaSetup.exe" /VERYSILENT /NORESTART
:have_ollama
if not exist "%OLLAMA_EXE%" goto fail
echo  OK : Ollama est installe.
echo.
echo  [2/4] Demarrage d'Ollama...
curl.exe -s -o nul http://127.0.0.1:11434/api/version
if errorlevel 1 start "" /min "%OLLAMA_EXE%" serve
timeout /t 6 /nobreak >nul
echo.
echo  [3/4] Telechargement des modeles (2 x 3,3 Go, quelques minutes)...
echo        - qwen3-vl:4b-instruct : reponses rapides
"%OLLAMA_EXE%" pull qwen3-vl:4b-instruct
if errorlevel 1 goto fail
echo        - qwen3-vl:4b : reflexion approfondie
"%OLLAMA_EXE%" pull qwen3-vl:4b
if errorlevel 1 goto fail
echo.
echo  [4/4] Demarrage automatique du Prof IA avec Windows...
set "STARTUP=%APPDATA%\Microsoft\Windows\Start Menu\Programs\Startup"
> "%STARTUP%\Prof IA Masterclass.vbs" echo CreateObject("WScript.Shell").Run "powershell.exe -NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File ""%~dp0prof-ia-worker.ps1""", 0, False
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0redemarrer.ps1"
echo.
echo  ==== Termine ! Le Prof IA est en ligne sur maths.zetsu.fr ====
echo  Il redemarre tout seul a chaque allumage du PC.
echo  Pour l'arreter definitivement : double-clic sur ARRETER-PROF-IA.cmd
echo.
pause
exit /b 0
:fail
echo.
echo  *** Une etape a echoue. Fais une capture de cette fenetre et envoie-la a Claude. ***
pause
exit /b 1
