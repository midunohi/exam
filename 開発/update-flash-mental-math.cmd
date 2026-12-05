@echo off
call "%~dp0build.cmd" --no-pause
exit /b %ERRORLEVEL%
