@echo off
title WishLink Events - Luxury Birthday Party Invitation (WLE-2026-0001)
echo Starting WLE-2026-0001 Birthday Party Invitation...
echo Open http://localhost:3003 in your browser once ready.
echo.
cd /d "%~dp0"
if exist ".next\BUILD_ID" (
  npm run start
) else (
  npm run dev
)
pause
