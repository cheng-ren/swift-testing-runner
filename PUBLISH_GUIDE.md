# 发布到 VSCode Marketplace 指南

## 📋 发布前准备清单

### 1. 完善插件信息

#### ✅ 必需项（已完成）
- [x] `package.json` 中的基本信息
- [x] `publisher` 字段（已设置为 "rencheng"）
- [x] `version` 版本号
- [x] `description` 描述

#### 📝 建议补充项

**添加仓库地址：**
在 `package.json` 中添加：
```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/你的用户名/swift-testing-runner.git"
  },
  "bugs": {
    "url": "https://github.com/你的用户名/swift-testing-runner/issues"
  },
  "homepage": "https://github.com/你的用户名/swift-testing-runner#readme"
}
```

**添加图标：**
准备一个 128x128 的 PNG 图标，放在项目根目录：
```json
{
  "icon": "icon.png"
}
```

**添加关键词：**
```json
{
  "keywords": [
    "swift",
    "testing",
    "test",
    "xcode",
    "swift-testing",
    "test-runner"
  ]
}
```

---

## 🚀 发布步骤

### 步骤 1: 创建 Microsoft 账号和 Publisher

#### 1.1 创建 Azure DevOps 账号
1. 访问 https://dev.azure.com
2. 使用 Microsoft 账号登录（或创建新账号）
3. 创建一个组织（如果还没有）

#### 1.2 创建 Personal Access Token (PAT)
1. 登录 Azure DevOps
2. 点击右上角的用户设置图标
3. 选择 "Personal access tokens"
4. 点击 "+ New Token"
5. 设置：
   - **Name**: `vsce-publish`（随便起名）
   - **Organization**: 选择你的组织
   - **Expiration**: 设置过期时间（建议 90 天或自定义）
   - **Scopes**: 选择 **"Custom defined"**
   - 勾选 **"Marketplace" > "Manage"**
6. 点击 "Create"
7. **重要：** 复制生成的 Token（只显示一次！）

#### 1.3 创建 Publisher
1. 访问 https://marketplace.visualstudio.com/manage
2. 使用同样的 Microsoft 账号登录
3. 点击 "Create publisher"
4. 填写信息：
   - **Name**: `rencheng`（必须和 package.json 中一致）
   - **Display name**: 显示名称（如 "Ren Cheng"）
   - **Description**: 简短介绍自己
5. 点击 "Create"

---

### 步骤 2: 使用 vsce 发布

#### 2.1 安装 vsce（已安装可跳过）
由于 Node.js 版本限制，我们直接用 npx：

```bash
cd /Users/yiche/Documents/GitHub/swift-testing-runner
```

#### 2.2 登录 Publisher
```bash
npx vsce@2.15.0 login rencheng
```

会提示输入 PAT Token，粘贴之前复制的 Token 并回车。

#### 2.3 发布插件
```bash
npx vsce@2.15.0 publish
```

或者指定版本号发布：
```bash
npx vsce@2.15.0 publish 0.1.0
```

发布成功后会显示：
```
Published rencheng.swift-testing-runner@0.1.0
```

---

### 步骤 3: 验证发布

1. 访问 https://marketplace.visualstudio.com/
2. 搜索 "Swift Testing Runner"
3. 应该能看到你的插件了！

---

## 📦 后续版本更新

### 更新版本号
编辑 `package.json`：
```json
{
  "version": "0.1.1"  // 改为新版本号
}
```

### 发布新版本
```bash
# 方法 1: 自动增加版本号
npx vsce@2.15.0 publish patch   # 0.1.0 -> 0.1.1
npx vsce@2.15.0 publish minor   # 0.1.0 -> 0.2.0
npx vsce@2.15.0 publish major   # 0.1.0 -> 1.0.0

# 方法 2: 手动指定版本号
npx vsce@2.15.0 publish 0.2.0
```

---

## 🎨 优化插件页面

### 添加徽章到 README.md
```markdown
# Swift Testing Runner

[![Version](https://img.shields.io/visual-studio-marketplace/v/rencheng.swift-testing-runner)](https://marketplace.visualstudio.com/items?itemName=rencheng.swift-testing-runner)
[![Installs](https://img.shields.io/visual-studio-marketplace/i/rencheng.swift-testing-runner)](https://marketplace.visualstudio.com/items?itemName=rencheng.swift-testing-runner)
[![Rating](https://img.shields.io/visual-studio-marketplace/r/rencheng.swift-testing-runner)](https://marketplace.visualstudio.com/items?itemName=rencheng.swift-testing-runner)
```

### 添加 GIF 演示
在 README 中添加使用演示：
```markdown
![Demo](images/demo.gif)
```

### 完善 README 内容
- 清晰的功能介绍
- 安装说明
- 使用示例（带截图）
- 配置说明
- 常见问题解答

---

## 🔧 发布前检查

在发布前运行：
```bash
# 检查打包是否正常
npx vsce@2.15.0 package

# 检查是否有问题
npx vsce@2.15.0 ls
```

---

## 📝 完整的 package.json 示例

```json
{
  "name": "swift-testing-runner",
  "displayName": "Swift Testing Runner",
  "description": "Run Swift Testing tests directly from the editor, similar to Xcode",
  "version": "0.1.0",
  "publisher": "rencheng",
  "icon": "icon.png",
  "engines": {
    "vscode": "^1.80.0"
  },
  "categories": [
    "Testing",
    "Programming Languages"
  ],
  "keywords": [
    "swift",
    "testing",
    "test",
    "xcode",
    "swift-testing",
    "test-runner"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/你的用户名/swift-testing-runner.git"
  },
  "bugs": {
    "url": "https://github.com/你的用户名/swift-testing-runner/issues"
  },
  "homepage": "https://github.com/你的用户名/swift-testing-runner#readme",
  "license": "MIT",
  "activationEvents": [
    "onLanguage:swift"
  ],
  "main": "./out/extension.js",
  ...
}
```

---

## 🎯 发布后别人如何安装

### 方法 1: VSCode/Cursor 内搜索
1. 打开扩展面板（Cmd+Shift+X）
2. 搜索 "Swift Testing Runner"
3. 点击 "Install"

### 方法 2: 命令行安装
```bash
code --install-extension rencheng.swift-testing-runner
```

### 方法 3: Marketplace 网站
访问：https://marketplace.visualstudio.com/items?itemName=rencheng.swift-testing-runner

---

## ⚠️ 注意事项

1. **Publisher 名称必须唯一**  
   如果 "rencheng" 已被占用，需要换一个

2. **保存好 PAT Token**  
   Token 只显示一次，建议保存到密码管理器

3. **遵守 Marketplace 规则**  
   - 不要包含敏感信息
   - 确保有适当的许可证
   - 描述要准确，不夸大

4. **版本号规范**  
   遵循语义化版本：`主版本.次版本.修订号`

---

## 🆘 常见问题

### Q: 发布失败，提示 "Publisher not found"
A: 确保已在 https://marketplace.visualstudio.com/manage 创建 Publisher

### Q: 无法登录，提示 Token 无效
A: 检查 Token 是否正确，权限是否包含 "Marketplace > Manage"

### Q: 发布成功但搜索不到
A: 新发布的插件可能需要几分钟才能在搜索中显示

### Q: 想撤回已发布的版本
A: 访问 Marketplace 管理页面，可以 unpublish 特定版本

---

## 📚 相关资源

- [官方发布文档](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
- [Marketplace 管理页面](https://marketplace.visualstudio.com/manage)
- [Azure DevOps](https://dev.azure.com)

