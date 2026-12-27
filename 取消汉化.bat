@echo off
title Capy zh-CN
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0files\capy-zh.ps1" -Mode uninstall
echo.
pause
