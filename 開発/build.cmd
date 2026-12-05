@echo off
call "%~dp0..\..\..\archive\AGENTS\build\build.cmd" --exam %*
exit /b %ERRORLEVEL%
