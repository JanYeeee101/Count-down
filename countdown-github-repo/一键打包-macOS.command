#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if ! command -v npm >/dev/null 2>&1; then
  echo "未找到 npm/Node.js，请先安装 Node.js。"
  exit 1
fi
npm install
npx electron-builder
echo "已完成，产物在 dist/ 目录下。"
