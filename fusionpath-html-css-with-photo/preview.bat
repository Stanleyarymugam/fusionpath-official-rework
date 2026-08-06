@echo off
where python >nul 2>&1
if %ERRORLEVEL%==0 (
  echo Starting Python HTTP server on port 8000...
  python -m http.server 8000
) else (
  where npx >nul 2>&1
  if %ERRORLEVEL%==0 (
    echo Starting http-server (npx) on port 8000...
    npx http-server -p 8000
  ) else (
    echo Neither Python nor npx found. Install Python or Node.js to use preview.bat
    pause
  )
)
