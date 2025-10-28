# 更新日志

所有重要的项目更改都会记录在这个文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
版本号遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [0.1.0] - 2025-10-28

### ✨ 新增功能

- 🎯 **CodeLens 集成**: 在 `@Test` 函数上方显示"运行"和"调试"按钮
- ⚡ **快速运行**: 点击按钮直接运行单个测试用例
- 📊 **实时输出**: 在输出面板显示测试执行过程和结果
- 🔍 **自动检测**: 自动识别 `.xcodeproj` 和 `Package.swift` 项目
- ⚙️ **灵活配置**: 支持手动配置项目路径和 Xcode Scheme
- 📱 **状态栏提示**: 在状态栏显示测试运行状态和结果
- 💬 **通知提醒**: 测试完成后弹出成功/失败通知
- 📝 **命令支持**: 提供运行测试和运行所有测试的命令

### 🎨 用户界面

- CodeLens 按钮样式: `▶ Run Test` 和 `⚙ Debug`
- 输出面板: "Swift Testing Runner"
- 状态栏图标: 
  - `$(sync~spin)` - 运行中
  - `$(check)` - 测试通过
  - `$(x)` - 测试失败

### 🔧 技术实现

- 使用 TypeScript 开发
- 基于 VS Code Extension API
- 支持 Swift Testing 框架 (`@Test` 注解)
- 通过 `xcodebuild` 和 `swift test` 执行测试
- 正则表达式解析 Swift 代码

### 📦 项目结构

```
swift-testing-runner/
├── src/
│   ├── extension.ts       # 扩展入口
│   ├── testCodeLens.ts    # CodeLens 提供者
│   └── testRunner.ts      # 测试运行器
├── package.json           # 扩展配置
└── tsconfig.json          # TypeScript 配置
```

### ⚙️ 配置选项

- `swiftTestingRunner.projectPath` - 项目路径
- `swiftTestingRunner.scheme` - Xcode Scheme 名称
- `swiftTestingRunner.showInlineResults` - 显示行内结果

### 🎯 支持范围

- **平台**: macOS
- **编辑器**: VS Code 1.80+, Cursor
- **语言**: Swift 5.9+
- **框架**: Swift Testing
- **项目**: Xcode 项目, Swift Package Manager

### 📖 文档

- README.md - 扩展说明
- INSTALL.md - 安装指南
- DEMO.md - 使用演示
- PROJECT_STRUCTURE.md - 项目结构
- CHANGELOG.md - 更新日志

### 🐛 已知问题

- [ ] 调试功能尚未实现
- [ ] 暂不支持 XCTest 框架
- [ ] 不支持 iOS 模拟器测试
- [ ] 参数化测试显示待优化

### 🔮 未来计划

- [ ] 实现调试功能（集成 LLDB）
- [ ] 添加测试资源管理器视图
- [ ] 支持显示测试覆盖率
- [ ] 支持参数化测试
- [ ] 支持 XCTest 框架
- [ ] 性能分析集成
- [ ] 测试结果历史记录
- [ ] 快捷键自定义

---

## 版本说明

### 版本号规则

- **主版本号 (Major)**: 不兼容的 API 修改
- **次版本号 (Minor)**: 向下兼容的功能性新增
- **修订号 (Patch)**: 向下兼容的问题修正

### 变更类型

- **新增 (Added)**: 新功能
- **变更 (Changed)**: 对现有功能的变更
- **弃用 (Deprecated)**: 即将移除的功能
- **移除 (Removed)**: 已移除的功能
- **修复 (Fixed)**: Bug 修复
- **安全 (Security)**: 安全相关的修复

---

## [Unreleased] - 开发中

### 计划新增

- 调试功能支持
- 测试资源管理器 UI
- 更多项目类型支持

### 考虑中

- CI/CD 集成
- 云端测试支持
- 团队协作功能

---

**注意**: 这是第一个公开版本 (0.1.0)，功能还在不断完善中。欢迎提供反馈和建议！

---

最后更新: 2025-10-28

