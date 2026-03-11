#!/bin/bash
# 推送代码到GitHub的脚本
# 使用方法: ./push-to-github.sh YOUR_TOKEN

TOKEN=$1

if [ -z "$TOKEN" ]; then
    echo "请提供GitHub Personal Access Token"
    echo "使用方法: ./push-to-github.sh ghp_xxxxxxxxxxxx"
    exit 1
fi

cd /Users/calvin/CodeBuddy/Claw/pokemon-dex

# 使用token推送
git push https://${TOKEN}@github.com/cjkobe07/pokemon-dex.git main

echo "✅ 推送完成!"
