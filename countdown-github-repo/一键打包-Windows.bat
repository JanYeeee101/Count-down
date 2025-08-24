@echo off
title Countdown Overlay - 一键打包
where npm >nul 2>nul || (
  echo 未找到 npm/Node.js，请先安装 Node.js 再运行此脚本。
  pause
  exit /b 1
)
call npm install
call npx electron-builder
echo 已完成，产物在 dist\ 目录下。
pause
