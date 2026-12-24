@echo off
rem Opens the Rei no Hoshi reader on http://localhost:8080
cd /d "%~dp0"
set PORT=8080
set PY=
where py >nul 2>nul && set PY=py
if not defined PY where python >nul 2>nul && set PY=python
if not defined PY if exist "C:\AI\ComfyUI_windows_portable\python_embeded\python.exe" set PY="C:\AI\ComfyUI_windows_portable\python_embeded\python.exe"
if not defined PY (
  echo Python was not found. Opening the reader straight from the folder instead.
  start "" "%~dp0index.html"
  pause
  exit /b
)
start "" http://localhost:%PORT%/
echo Reader running on http://localhost:%PORT%/  -  close this window to stop it.
%PY% -m http.server %PORT% --bind 127.0.0.1
