@echo off
cd /d "%~dp0apps\api"
python -m uvicorn app.main:app --reload
