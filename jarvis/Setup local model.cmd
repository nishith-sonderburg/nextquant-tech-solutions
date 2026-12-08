@echo off
setlocal
where ollama >nul 2>nul
if not errorlevel 1 goto installed
if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" goto local
winget install --exact --id Ollama.Ollama --scope user --source winget --silent --accept-package-agreements --accept-source-agreements
if errorlevel 1 goto failed
:local
set "ollamaExe=%LOCALAPPDATA%\Programs\Ollama\ollama.exe"
goto pull
:installed
set "ollamaExe=ollama"
:pull
"%ollamaExe%" pull qwen2.5:1.5b
if errorlevel 1 goto failed
echo JARVIS local model ready.
exit /b 0
:failed
echo Setup did not complete. Open Ollama and run this setup again.
exit /b 1
