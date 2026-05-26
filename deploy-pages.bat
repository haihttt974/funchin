@echo off
setlocal

cd /d "%~dp0"

echo.
echo ========================================
echo  Funchin - Push and Deploy to GitHub Pages
echo ========================================
echo.

where git >nul 2>nul
if errorlevel 1 (
  echo ERROR: Git is not installed or not available in PATH.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js/npm is not installed or not available in PATH.
  pause
  exit /b 1
)

echo Checking code...
call npm run lint
if errorlevel 1 (
  echo.
  echo ERROR: Lint failed. Please fix the errors above, then run this file again.
  pause
  exit /b 1
)

echo.
echo Building static site for GitHub Pages...
call npm run build:pages
if errorlevel 1 (
  echo.
  echo ERROR: Build failed. Please fix the errors above, then run this file again.
  pause
  exit /b 1
)

echo.
echo Checking for changes...
git status --short > "%TEMP%\funchin_git_status.txt"
for %%A in ("%TEMP%\funchin_git_status.txt") do set STATUS_SIZE=%%~zA

if "%STATUS_SIZE%"=="0" (
  echo No code changes found. Nothing to push.
  del "%TEMP%\funchin_git_status.txt" >nul 2>nul
  pause
  exit /b 0
)

echo.
echo Changes found:
type "%TEMP%\funchin_git_status.txt"
del "%TEMP%\funchin_git_status.txt" >nul 2>nul

echo.
set /p COMMIT_MSG=Commit message (press Enter for default): 
if "%COMMIT_MSG%"=="" set COMMIT_MSG=Update website

echo.
echo Saving changes to Git...
git add .
if errorlevel 1 (
  echo ERROR: Could not stage changes.
  pause
  exit /b 1
)

git commit -m "%COMMIT_MSG%"
if errorlevel 1 (
  echo ERROR: Could not create commit.
  pause
  exit /b 1
)

echo.
echo Pushing to GitHub...
git push origin main
if errorlevel 1 (
  echo.
  echo ERROR: Push failed. Check your internet connection or GitHub login.
  pause
  exit /b 1
)

echo.
echo ========================================
echo  Done.
echo  GitHub Pages will deploy automatically.
echo  Check the Actions tab if the site is not updated yet.
echo ========================================
echo.
pause
