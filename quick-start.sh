#!/bin/bash

# Swift Testing Runner - 快速启动脚本

echo "🚀 Swift Testing Runner - 快速启动"
echo "=================================="
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在 swift-testing-runner 目录中运行此脚本"
    exit 1
fi

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装完成"
    echo ""
fi

# 编译项目
echo "🔨 编译 TypeScript..."
npm run compile
if [ $? -ne 0 ]; then
    echo "❌ 编译失败"
    exit 1
fi
echo "✅ 编译完成"
echo ""

# 提示用户下一步操作
echo "✨ 准备就绪！"
echo ""
echo "📖 使用方法："
echo ""
echo "方法 1: 开发模式测试（推荐）"
echo "  1. 在 Cursor/VS Code 中打开此目录"
echo "  2. 按 F5 启动扩展开发窗口"
echo "  3. 在新窗口中打开 Leetcode 项目"
echo "  4. 打开任何包含 @Test 的 Swift 文件"
echo "  5. 查看代码左侧的运行按钮！"
echo ""
echo "方法 2: 打包安装"
echo "  1. 运行: npm install -g @vscode/vsce"
echo "  2. 运行: vsce package"
echo "  3. 在 Cursor 中安装生成的 .vsix 文件"
echo ""
echo "详细说明请查看: INSTALL.md"
echo ""
echo "🎉 准备好体验类似 Xcode 的测试运行体验了吗？"

