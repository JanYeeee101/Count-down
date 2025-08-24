#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "未找到 npm/Node.js，请先安装 Node.js。"
  exit 1
fi
if [ ! -d "node_modules" ]; then
  echo "正在安装依赖（第一次会稍久）..."
  npm install
fi
echo "启动应用..."
npm run start
