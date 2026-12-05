@echo off
call "%~dp0..\..\..\archive\build.cmd" --exam %*
exit /b %ERRORLEVEL%
