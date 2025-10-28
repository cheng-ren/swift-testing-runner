# 安装和使用指南

## 🚀 快速开始

### 方法 1: 开发模式（推荐用于测试）

1. **打开扩展项目**

```bash
cd /Users/yiche/Documents/GitHub/Leetcode/swift-testing-runner
code .
```

2. **在 VS Code/Cursor 中按 F5**

这会启动一个新的扩展开发窗口，扩展会自动加载。

3. **在新窗口中打开您的 Leetcode 项目**

```
File > Open Folder > 选择 /Users/yiche/Documents/GitHub/Leetcode
```

4. **打开任何包含测试的 Swift 文件**

例如：`Leetcode/所有题目/236. 二叉树的最近公共祖先/二叉树的最近公共祖先.swift`

您应该会看到 `@Test` 函数上方出现 **[▶ Run Test]** 和 **[⚙ Debug]** 按钮！

---

### 方法 2: 安装为本地扩展

1. **打包扩展**

```bash
cd /Users/yiche/Documents/GitHub/Leetcode/swift-testing-runner
npm install -g @vscode/vsce
vsce package
```

这会生成 `swift-testing-runner-0.1.0.vsix` 文件。

2. **安装扩展**

在 Cursor/VS Code 中：
- 打开命令面板 (`Cmd+Shift+P`)
- 输入 "Install from VSIX"
- 选择生成的 `.vsix` 文件

或使用命令行：

```bash
code --install-extension swift-testing-runner-0.1.0.vsix
```

3. **重启 Cursor/VS Code**

---

## ⚙️ 配置扩展

打开 Cursor/VS Code 设置 (`Cmd+,`)，搜索 "Swift Testing Runner"：

### 为您的 Leetcode 项目配置

```json
{
  "swiftTestingRunner.projectPath": "/Users/yiche/Documents/GitHub/Leetcode/Leetcode.xcodeproj",
  "swiftTestingRunner.scheme": "LeetcodeTest",
  "swiftTestingRunner.showInlineResults": true
}
```

💡 **提示**：如果留空，扩展会自动检测项目配置！

---

## 🎯 使用示例

### 1. 运行单个测试

打开文件：`Leetcode/所有题目/236. 二叉树的最近公共祖先/二叉树的最近公共祖先.swift`

```swift
@Suite(.tags(.树))
struct 二叉树的最近公共祖先 {
    
    @Test func testUnit0() {  // ⬅️ 点击这里的 [▶ Run Test] 按钮
        let node3 = TreeNode(3)
        // ... 测试代码
    }
    
    @Test func showProblem() async throws {  // ⬅️ 这里也会有按钮
        showMarkdown(#filePath)
    }
}
```

### 2. 查看测试输出

点击运行按钮后：
- 底部会打开 "Swift Testing Runner" 输出面板
- 显示完整的测试命令和输出
- 状态栏显示测试结果（通过/失败 + 运行时间）

### 3. 运行所有测试

- 打开命令面板 (`Cmd+Shift+P`)
- 输入 "Swift Testing Runner: Run All Tests"
- 所有测试会依次执行

---

## 🔍 功能演示

### CodeLens 按钮

在每个 `@Test` 函数上方会显示：

```
▶ Run Test | ⚙ Debug
@Test func testUnit0() {
    // 测试代码
}
```

### 输出面板

```
Running test: 二叉树的最近公共祖先.testUnit0
────────────────────────────────────────────────────────────
Command: xcodebuild test -project "Leetcode.xcodeproj" -scheme LeetcodeTest -destination 'platform=macOS' -only-testing:LeetcodeTest/二叉树的最近公共祖先/testUnit0

Testing started
Test suite '二叉树的最近公共祖先' started on 'My Mac'
✅ Test 'testUnit0()' passed (0.001 seconds)
Test suite '二叉树的最近公共祖先' passed

** TEST SUCCEEDED **
────────────────────────────────────────────────────────────
Test completed in 2.34s
```

### 状态栏

- 🔄 运行中: `$(sync~spin) Running test...`
- ✅ 成功: `$(check) Test passed (2.34s)`
- ❌ 失败: `$(x) Test failed`

---

## 🛠️ 故障排除

### 问题 1: 看不到 CodeLens 按钮

**解决方案：**
1. 确保文件是 `.swift` 格式
2. 确保使用了 `@Test` 注解（不是 XCTest 的 `func testXXX()`）
3. 重新加载窗口: `Cmd+Shift+P` > "Reload Window"

### 问题 2: 点击按钮没有反应

**解决方案：**
1. 打开输出面板查看错误信息
2. 检查项目路径和 scheme 配置是否正确
3. 在终端测试命令是否可用：
   ```bash
   xcodebuild -project Leetcode.xcodeproj -scheme LeetcodeTest -showBuildSettings
   ```

### 问题 3: 找不到项目或 scheme

**解决方案：**

手动配置项目信息（在 `.vscode/settings.json` 中）：

```json
{
  "swiftTestingRunner.projectPath": "/Users/yiche/Documents/GitHub/Leetcode/Leetcode.xcodeproj",
  "swiftTestingRunner.scheme": "LeetcodeTest"
}
```

---

## 📝 支持的测试格式

### ✅ 支持

```swift
// Swift Testing 框架
@Suite struct MyTests {
    @Test func testSomething() { }
    @Test func testAnother() async throws { }
}
```

### ❌ 暂不支持

```swift
// XCTest 框架（传统格式）
class MyTests: XCTestCase {
    func testSomething() { }  // ⬅️ 不会显示运行按钮
}
```

---

## 🎓 下一步

- 🔧 查看 [README.md](./README.md) 了解更多功能
- 🐛 遇到问题？检查输出面板的错误信息
- 💡 有建议？欢迎提 Issue 或 PR！

---

## 🎉 开始使用

现在您可以像在 Xcode 中一样，在 Cursor/VS Code 中愉快地运行 Swift 测试了！

**快捷键提示：**
- `F5` - 启动扩展开发模式
- `Cmd+Shift+P` - 打开命令面板
- `Cmd+,` - 打开设置

