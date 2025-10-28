# Swift Testing Runner for VS Code/Cursor

一个类似 Xcode 的 Swift Testing 测试运行器扩展，可以直接在编辑器中点击运行测试用例。

## ✨ 特性

- 🎯 **CodeLens 支持**：在 `@Test` 函数旁边显示"运行"和"调试"按钮
- ⚡ **快速运行**：点击按钮直接运行单个测试
- 📊 **实时输出**：在输出面板中显示测试结果
- 🔍 **自动检测**：自动检测 `.xcodeproj` 或 `Package.swift` 项目
- ⚙️ **灵活配置**：支持手动配置项目路径和 scheme

## 🚀 使用方法

### 1. 安装扩展

在 Cursor/VS Code 中打开扩展目录：

```bash
cd swift-testing-runner
npm install
npm run compile
```

然后按 `F5` 启动调试模式，或使用以下命令打包安装：

```bash
npm install -g @vscode/vsce
vsce package
code --install-extension swift-testing-runner-0.1.0.vsix
```

### 2. 运行测试

打开包含 Swift Testing 测试的文件，您会在 `@Test` 函数上方看到：

```swift
@Suite(.tags(.树))
struct 二叉树的最近公共祖先 {
    
    @Test func testUnit0() {  // ⬅️ 这里会显示 [▶ Run Test] [⚙ Debug] 按钮
        // 测试代码...
    }
}
```

点击 **▶ Run Test** 即可运行该测试！

### 3. 查看结果

- ✅ 测试通过：状态栏显示绿色勾号和运行时间
- ❌ 测试失败：状态栏显示红色叉号，输出面板显示详细错误
- 所有测试输出都会显示在 "Swift Testing Runner" 输出面板中

## ⚙️ 配置

打开 VS Code 设置，搜索 "Swift Testing Runner"：

```json
{
  // 项目路径（留空自动检测）
  "swiftTestingRunner.projectPath": "",
  
  // Xcode Scheme 名称（留空自动检测）
  "swiftTestingRunner.scheme": "LeetcodeTest",
  
  // 是否显示行内结果
  "swiftTestingRunner.showInlineResults": true
}
```

### 自动检测规则

扩展会按以下顺序查找项目：

1. 使用配置的 `projectPath`（如果设置）
2. 在工作区中搜索 `.xcodeproj` 文件
3. 在工作区中搜索 `Package.swift` 文件

对于 Xcode 项目，会尝试推断 scheme 名称（通常是 `项目名Test`）。

## 📋 命令

- `Swift Testing Runner: Run Test` - 运行单个测试
- `Swift Testing Runner: Debug Test` - 调试测试（即将推出）
- `Swift Testing Runner: Run All Tests` - 运行所有测试

可以通过命令面板（`Cmd+Shift+P`）访问这些命令。

## 🛠️ 支持的项目类型

- ✅ Xcode 项目（`.xcodeproj`）
- ✅ Swift Package Manager（`Package.swift`）
- ✅ Swift Testing 框架（`@Test` 注解）

## 📝 示例

对于您的 Leetcode 项目，扩展会自动检测：

```
项目路径: /Users/yiche/Documents/GitHub/Leetcode/Leetcode.xcodeproj
Scheme: LeetcodeTest
测试文件: Leetcode/所有题目/**/*.swift
```

点击任何 `@Test` 函数旁的运行按钮，扩展会执行：

```bash
xcodebuild test \
  -project "Leetcode.xcodeproj" \
  -scheme LeetcodeTest \
  -destination 'platform=macOS' \
  -only-testing:LeetcodeTest/二叉树的最近公共祖先/testUnit0
```

## 🐛 故障排除

### 找不到项目

如果自动检测失败，请在设置中手动指定项目路径：

```json
{
  "swiftTestingRunner.projectPath": "/path/to/your/Leetcode.xcodeproj",
  "swiftTestingRunner.scheme": "LeetcodeTest"
}
```

### 测试无法运行

1. 确保已安装 Xcode 和命令行工具
2. 在终端中测试命令是否可用：`xcodebuild -version`
3. 检查项目是否可以在 Xcode 中正常构建

### CodeLens 不显示

1. 确保文件语言模式为 Swift
2. 检查是否使用了 `@Test` 注解（而非 XCTest）
3. 尝试重新加载窗口：`Cmd+Shift+P` > "Reload Window"

## 🔮 路线图

- [ ] 支持调试功能
- [ ] 显示测试覆盖率
- [ ] 支持参数化测试
- [ ] 测试资源管理器视图
- [ ] 性能分析集成

## 📄 许可证

MIT License

## 🙏 贡献

欢迎提交 Issue 和 Pull Request！

