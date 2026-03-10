#!/bin/bash

# DataSphere 开发环境启动脚本
# 使用方法: ./dev.sh [app-name]
# 示例: ./dev.sh base, ./dev.sh portal, ./dev.sh all

cd "$(dirname "$0")"

# 定义端口映射
declare -A APP_PORTS=(
  ["portal"]=1800
  ["base"]=1801
  ["database"]=1802
  ["integration"]=1803
  ["masterdata"]=1804
  ["normalize"]=1805
  ["quality"]=1806
  ["hie"]=1807
  ["data-service"]=1808
  ["visualization"]=1809
  ["template"]=1810
)

start_app() {
  local app=$1
  local port=${APP_PORTS[$app]}
  echo "Starting $app on port $port..."
  cd "apps/$app" && pnpm dev &
  cd ../..
}

case "$1" in
  "all")
    echo "Starting all apps..."
    for app in "${!APP_PORTS[@]}"; do
      start_app "$app"
    done
    ;;
  "")
    echo "Usage: ./dev.sh [app-name|all]"
    echo "Available apps: ${!APP_PORTS[@]}"
    ;;
  *)
    if [[ -n "${APP_PORTS[$1]}" ]]; then
      start_app "$1"
    else
      echo "Unknown app: $1"
      echo "Available apps: ${!APP_PORTS[@]}"
    fi
    ;;
esac

echo ""
echo "Apps running:"
for app in "${!APP_PORTS[@]}"; do
  port=${APP_PORTS[$app]}
  if curl -s "http://localhost:$port" > /dev/null 2>&1; then
    echo "  ✅ $app: http://localhost:$port"
  fi
done