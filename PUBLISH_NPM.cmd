@echo off
setlocal
echo ============================================
echo   Publishing gptscrapers-mcp v1.1.0 to npm
echo ============================================
echo.
call npm whoami >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
  echo Not signed in to npm yet. Opening npm login...
  call npm login
  if %ERRORLEVEL% NEQ 0 (
    echo Login cancelled or failed.
    pause
    exit /b 1
  )
)
echo.
echo Running npm publish --access public ...
call npm publish --access public
if %ERRORLEVEL% NEQ 0 (
  echo.
  echo Publish failed. Check the error above.
  pause
  exit /b 1
)
echo.
echo SUCCESS! gptscrapers-mcp is now live on npm:
echo   npx -y gptscrapers-mcp
echo   https://www.npmjs.com/package/gptscrapers-mcp
echo.
pause
