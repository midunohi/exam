@echo off
chcp 65001 >nul
copy /y "%~dp0..\..\..\study\数学_問題集\自作問題\算数\フラッシュ暗算.js" "%~dp0views\flash_mental_math.questions.js" >nul
exit /b %ERRORLEVEL%
