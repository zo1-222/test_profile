#!/bin/bash

# 获取用户输入的标题
TITLE=$1

if [ -z "$TITLE" ]; then
  echo "❌ 错误: 请提供文章标题"
  echo "用法: ./new-post.sh \"你的文章标题\""
  exit 1
fi

# 获取当前日期
DATE=$(date +%Y-%m-%d)

# 简单的文件名处理：将空格转换为横杠，转为小写
# 注意：这主要针对英文，如果是中文，建议手动重命名或直接使用
SLUG=$(echo "$TITLE" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')

# 确定文件路径
FILE_PATH="posts/$SLUG.md"

# 如果文件已存在，防止覆盖
if [ -f "$FILE_PATH" ]; then
  echo "⚠️ 警告: 文件 $FILE_PATH 已存在，正在为您创建带随机后缀的版本..."
  FILE_PATH="posts/$SLUG-$(date +%s).md"
fi

# 写入模板内容
cat <<EOF > "$FILE_PATH"
---
title: "$TITLE"
date: $DATE
category: "技术"
summary: "在这里输入文章简短摘要..."
---

# $TITLE

在此处开始编写您的内容...
EOF

echo "✨ 成功创建文章: $FILE_PATH"
echo "🚀 现在可以用 Typora 打开并开始创作了！"
