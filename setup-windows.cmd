@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul || (echo [ERROR] Node.js 24+ is required. & exit /b 1)
where npm >nul 2>nul || (echo [ERROR] npm is required. & exit /b 1)
where python >nul 2>nul || (echo [ERROR] Python 3.12+ is required. & exit /b 1)

echo [1/2] Installing frontend dependencies...
call npm ci || exit /b 1

echo [2/2] Installing FastAPI dependencies...
pushd apps\api
python -m pip install -e ".[test]" || (popd & exit /b 1)
popd

echo.
echo Setup complete. Run start-web.cmd and start-api.cmd in separate terminals.
endlocal
