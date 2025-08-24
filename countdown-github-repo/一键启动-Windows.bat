@echo off
setlocal ENABLEDELAYEDEXPANSION
title Countdown Overlay - 一键启动
where npm >nul 2>nul || (
  echo 未找到 npm/Node.js，请先安装 Node.js 再运行此脚本。
  pause
  exit /b 1
)
if not exist node_modules (
  echo 正在安装依赖（第一次会稍久）...
  call npm install
)
echo 启动应用...
call npm run start
pause
