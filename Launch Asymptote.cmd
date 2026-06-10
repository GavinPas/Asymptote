@echo off
cd /d "%~dp0"

if not exist "node_modules\electron\dist\electron.exe" (
  echo Installing Asymptote desktop dependencies...
  call npm.cmd install
)

if not exist "dist\index.html" (
  echo Building Asymptote...
  call npm.cmd run build
)

start "" "node_modules\electron\dist\electron.exe" .
