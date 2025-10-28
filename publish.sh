#!/bin/bash
# Swift Testing Runner 发布脚本

set -e  # 遇到错误立即退出

echo "📦 开始发布 Swift Testing Runner..."
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 编译
echo "🔨 编译 TypeScript..."
npm run compile

echo ""
echo "✅ 编译完成！"
echo ""
echo "现在你可以选择："
echo ""
echo "1️⃣  发布到 Marketplace (需要先登录)"
echo "   npx vsce@2.15.0 publish"
echo ""
echo "2️⃣  打包成 .vsix 文件"
echo "   npx vsce@2.15.0 package"
echo ""
echo "3️⃣  首次发布需要先登录:"
echo "   npx vsce@2.15.0 login rencheng"
echo ""

read -p "是否现在发布到 Marketplace? (y/N) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 发布中..."
    npx vsce@2.15.0 publish
    echo ""
    echo "🎉 发布成功！"
    echo ""
    echo "📍 查看插件:"
    echo "   https://marketplace.visualstudio.com/items?itemName=rencheng.swift-testing-runner"
else
    echo ""
    echo "📦 仅打包..."
    npx vsce@2.15.0 package
    echo ""
    echo "✅ 打包完成！"
    echo "生成文件: swift-testing-runner-*.vsix"
fi

