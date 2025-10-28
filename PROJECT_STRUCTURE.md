# 项目结构说明

```
swift-testing-runner/
├── .vscode/                    # VS Code 配置
│   ├── extensions.json         # 推荐扩展
│   ├── launch.json            # 调试配置
│   └── tasks.json             # 构建任务
│
├── src/                        # TypeScript 源代码
│   ├── extension.ts           # 扩展入口，注册命令和服务
│   ├── testCodeLens.ts        # CodeLens 提供者（显示运行按钮）
│   └── testRunner.ts          # 测试运行器（执行测试命令）
│
├── out/                        # 编译输出目录（自动生成）
│   ├── extension.js
│   ├── testCodeLens.js
│   └── testRunner.js
│
├── node_modules/               # NPM 依赖（自动安装）
│
├── package.json               # 扩展清单和配置
├── tsconfig.json              # TypeScript 编译配置
├── .eslintrc.json            # ESLint 代码规范
├── .gitignore                # Git 忽略文件
├── .vscodeignore             # 打包时忽略的文件
│
├── README.md                  # 扩展说明文档
├── INSTALL.md                 # 安装和使用指南
├── PROJECT_STRUCTURE.md       # 本文件（项目结构说明）
└── quick-start.sh            # 快速启动脚本
```

## 📁 核心文件说明

### `src/extension.ts`
扩展的主入口文件，负责：
- 创建输出通道
- 注册 CodeLens 提供者
- 注册命令（runTest, debugTest, runAllTests）
- 监听配置变化

### `src/testCodeLens.ts`
CodeLens 提供者，负责：
- 解析 Swift 文件，查找 `@Test` 和 `@Suite` 注解
- 在测试函数上方显示"运行"和"调试"按钮
- 提供测试信息给运行器

**关键方法：**
- `provideCodeLenses()` - 扫描文档并返回 CodeLens 对象
- `findTests()` - 解析 Swift 代码，提取测试信息

### `src/testRunner.ts`
测试运行器，负责：
- 自动检测项目类型（Xcode 或 SPM）
- 构建测试命令
- 执行测试并捕获输出
- 在输出面板显示结果
- 更新状态栏

**关键方法：**
- `runTest()` - 运行单个测试
- `runAllTests()` - 运行所有测试
- `findProjectInfo()` - 自动检测项目配置
- `buildTestCommand()` - 根据项目类型构建命令

## 🔧 工作原理

### 1. 扩展激活
当用户打开 Swift 文件时，扩展自动激活：
```typescript
"activationEvents": ["onLanguage:swift"]
```

### 2. 显示 CodeLens
CodeLens 提供者扫描文件：
```swift
@Test func testUnit0() {  // ⬅️ 在这里显示按钮
    // ...
}
```

### 3. 点击运行按钮
触发命令 `swift-testing-runner.runTest`，传递参数：
```typescript
{
  testName: "testUnit0",
  suiteName: "二叉树的最近公共祖先",
  filePath: "/path/to/file.swift"
}
```

### 4. 执行测试
测试运行器：
1. 检测项目类型（`.xcodeproj` 或 `Package.swift`）
2. 构建命令：
   ```bash
   xcodebuild test -project "Leetcode.xcodeproj" \
     -scheme LeetcodeTest \
     -destination 'platform=macOS' \
     -only-testing:LeetcodeTest/二叉树的最近公共祖先/testUnit0
   ```
3. 执行命令并捕获输出
4. 解析结果（成功/失败）
5. 更新 UI（状态栏、输出面板）

### 5. 显示结果
- ✅ 成功：状态栏显示 `$(check) Test passed (2.34s)`
- ❌ 失败：弹出错误提示，输出面板显示详细信息

## 🎨 扩展点

### Commands（命令）
```json
{
  "swift-testing-runner.runTest": "运行单个测试",
  "swift-testing-runner.debugTest": "调试测试",
  "swift-testing-runner.runAllTests": "运行所有测试"
}
```

### Configuration（配置）
```json
{
  "swiftTestingRunner.projectPath": "项目路径",
  "swiftTestingRunner.scheme": "Xcode Scheme",
  "swiftTestingRunner.showInlineResults": "显示行内结果"
}
```

### Language Support（语言支持）
- 文件类型: Swift (`.swift`)
- 测试框架: Swift Testing (`@Test` 注解)

## 🚀 扩展开发

### 安装依赖
```bash
npm install
```

### 编译
```bash
npm run compile
```

### 监听模式（自动编译）
```bash
npm run watch
```

### 调试
1. 在 VS Code 中打开项目
2. 按 `F5` 启动扩展开发主机
3. 在新窗口中测试扩展功能

### 打包发布
```bash
npm install -g @vscode/vsce
vsce package
```

生成 `swift-testing-runner-0.1.0.vsix` 文件。

## 📦 依赖包

主要依赖：
- `@types/vscode` - VS Code API 类型定义
- `@types/node` - Node.js 类型定义
- `typescript` - TypeScript 编译器
- `eslint` - 代码检查工具

## 🔮 未来计划

- [ ] 支持调试功能（集成 LLDB）
- [ ] 测试资源管理器视图
- [ ] 显示测试覆盖率
- [ ] 支持参数化测试
- [ ] 性能分析集成
- [ ] 支持 XCTest 框架

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

开发前请：
1. Fork 项目
2. 创建特性分支
3. 编写测试
4. 提交 PR

## 📄 许可证

MIT License - 自由使用和修改

