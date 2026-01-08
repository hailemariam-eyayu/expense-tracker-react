@echo off
echo Deploying Expense Tracker to Vercel...
set NODE_TLS_REJECT_UNAUTHORIZED=0
vercel --prod
pause