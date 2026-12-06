@echo off
call "%~dp0..\..\..\life\AGENTS\build\build.cmd" --exam %*
exit /b %ERRORLEVEL%
