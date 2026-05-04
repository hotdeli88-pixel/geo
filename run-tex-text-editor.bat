@echo off
setlocal

set "APP_DIR=%~dp0apps\tex-text-editor"

if not exist "%APP_DIR%\package.json" (
  echo [TeX Text Editor] Cannot find apps\tex-text-editor from this folder.
  echo Run this file from the tikz-skill project root.
  pause
  exit /b 1
)

where wsl.exe >nul 2>nul
if errorlevel 1 (
  echo [TeX Text Editor] WSL is required because the TeX toolchain runs in Linux.
  echo Install or enable WSL, then run this file again.
  pause
  exit /b 1
)

for /f "delims=" %%I in ('wsl.exe wslpath -a "%APP_DIR%"') do set "WSL_APP_DIR=%%I"

set "APP_URL=http://127.0.0.1:4173"

echo [TeX Text Editor] Starting local app...
echo [TeX Text Editor] Server window will stay open while the app is running.

start "TeX Text Editor Server" wsl.exe bash -lc "cd '%WSL_APP_DIR%' && npm start"

echo [TeX Text Editor] Waiting for server...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$url='%APP_URL%/api/samples'; $ok=$false; for($i=0; $i -lt 80; $i++){ try { $r=Invoke-WebRequest -UseBasicParsing -Uri $url -TimeoutSec 1; if($r.StatusCode -ge 200 -and $r.StatusCode -lt 500){ $ok=$true; break } } catch { Start-Sleep -Milliseconds 500 } }; if(-not $ok){ exit 1 }"
if errorlevel 1 (
  echo [TeX Text Editor] Server did not respond yet. Open this URL manually after the server finishes starting:
  echo %APP_URL%
  pause
  exit /b 1
)

echo [TeX Text Editor] Opening app: %APP_URL%
start "" "%APP_URL%"
exit /b 0
