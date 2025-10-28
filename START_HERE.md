# 🚀 从这里开始！

欢迎使用 **Swift Testing Runner** - 为 Cursor/VS Code 打造的类 Xcode 测试运行器！

## ⚡ 60 秒快速体验

### 第 1 步: 打开扩展项目

```bash
cd /Users/yiche/Documents/GitHub/Leetcode/swift-testing-runner
code .  # 或在 Cursor 中打开
```

### 第 2 步: 启动扩展开发模式

在 VS Code/Cursor 中按 **F5** 键

这会打开一个新的"扩展开发主机"窗口。

### 第 3 步: 在新窗口中打开 Leetcode 项目

在新打开的窗口中：
```
File > Open Folder > 选择 /Users/yiche/Documents/GitHub/Leetcode
```

### 第 4 步: 打开一个测试文件

例如：
```
Leetcode/所有题目/236. 二叉树的最近公共祖先/二叉树的最近公共祖先.swift
```

### 第 5 步: 看到魔法发生 ✨

在 `@Test` 函数上方，您会看到：

```
▶ Run Test | ⚙ Debug
```

点击 **▶ Run Test**，测试就会运行！🎉

---

## 📂 项目文件说明

```
swift-testing-runner/
│
├── 📖 START_HERE.md          ⬅️ 你在这里！
├── 📘 README.md              主要文档，功能说明
├── 📗 INSTALL.md             详细安装指南
├── 📙 DEMO.md                使用演示和技巧
├── 📕 PROJECT_STRUCTURE.md   代码结构说明
├── 📔 CHANGELOG.md           版本更新日志
│
├── ⚙️ package.json           扩展配置
├── 🔧 tsconfig.json          TypeScript 配置
├── 🛠️ quick-start.sh         快速启动脚本
│
├── 📁 src/                   源代码目录
│   ├── extension.ts          扩展入口
│   ├── testCodeLens.ts       CodeLens (显示按钮)
│   └── testRunner.ts         测试运行器 (执行测试)
│
├── 📁 .vscode/               VS Code 配置
│   ├── launch.json           调试配置
│   ├── tasks.json            构建任务
│   └── extensions.json       推荐扩展
│
└── 📁 out/                   编译输出 (自动生成)
```

---

## 🎯 选择您的路径

### 🔰 我是新手，只想快速体验

按照上面的"60秒快速体验"操作即可！

不需要安装依赖，直接按 F5 就能运行。

### 🔨 我想开发和自定义这个扩展

1. **安装依赖**
   ```bash
   npm install
   ```

2. **编译代码**
   ```bash
   npm run compile
   ```

3. **启动监听模式**（自动编译）
   ```bash
   npm run watch
   ```

4. **修改源代码**
   - `src/testCodeLens.ts` - 修改按钮显示逻辑
   - `src/testRunner.ts` - 修改测试执行逻辑
   - `src/extension.ts` - 添加新命令

5. **按 F5 测试更改**

### 📦 我想安装到 Cursor/VS Code 中正式使用

1. **打包扩展**
   ```bash
   npm install -g @vscode/vsce
   vsce package
   ```

2. **安装扩展**
   ```bash
   code --install-extension swift-testing-runner-0.1.0.vsix
   ```

3. **重启编辑器**

4. **配置项目**（可选）
   
   在 `.vscode/settings.json` 中添加：
   ```json
   {
     "swiftTestingRunner.projectPath": "/path/to/Leetcode.xcodeproj",
     "swiftTestingRunner.scheme": "LeetcodeTest"
   }
   ```

---

## 📚 推荐阅读顺序

1. **START_HERE.md** (您在这里) - 快速开始
2. **DEMO.md** - 查看使用演示和效果
3. **README.md** - 了解完整功能
4. **INSTALL.md** - 详细安装和配置指南
5. **PROJECT_STRUCTURE.md** - 如果想修改代码
6. **CHANGELOG.md** - 版本历史

---

## 🎬 实际效果演示

### 代码中的样子

```swift
@Suite(.tags(.树))
struct 二叉树的最近公共祖先 {
    
    // ⬇️ 在这一行上方会显示按钮
    @Test func testUnit0() {
        let node3 = TreeNode(3)
        let node5 = TreeNode(5)
        // ... 测试代码
        
        let ret = Solution0().lowestCommonAncestor(root, node0, node8)
        #expect(ret?.val == 1)
    }
}
```

### 点击后的输出

```
Running test: 二叉树的最近公共祖先.testUnit0
────────────────────────────────────────────────────────────
Command: xcodebuild test -project "Leetcode.xcodeproj" ...

Testing started
✅ Test 'testUnit0()' passed (0.012 seconds)

** TEST SUCCEEDED **
────────────────────────────────────────────────────────────
Test completed in 2.34s
```

### 状态栏显示

```
✓ Test passed (2.34s)
```

---

## 💡 重要提示

### ✅ 支持的格式

```swift
// ✅ Swift Testing 框架 - 支持
@Test func myTest() { }

// ❌ XCTest 框架 - 暂不支持
func testMyFunction() { }  // XCTestCase 子类
```

### ⚙️ 自动检测

扩展会自动查找：
- `.xcodeproj` 文件
- `Package.swift` 文件
- Xcode Scheme

如果检测不正确，可以在设置中手动配置。

### 🎯 工作原理

```
代码中的 @Test
    ↓
CodeLens 识别并显示按钮
    ↓
用户点击按钮
    ↓
查找项目配置
    ↓
构建并执行 xcodebuild 命令
    ↓
捕获输出并显示结果
```

---

## 🆘 遇到问题？

### 问题 1: 按 F5 没反应
**解决**: 确保在 VS Code/Cursor 中打开了 `swift-testing-runner` 目录。

### 问题 2: 看不到运行按钮
**解决**: 
- 确保文件是 `.swift` 格式
- 确保使用了 `@Test` 注解
- 尝试重新加载窗口 (`Cmd+Shift+P` > "Reload Window")

### 问题 3: 点击按钮报错
**解决**:
- 打开输出面板查看错误信息
- 检查是否能在终端运行: `xcodebuild -version`
- 查看 [INSTALL.md](./INSTALL.md) 的故障排除部分

---

## 🎓 学习资源

### VS Code 扩展开发
- [官方文档](https://code.visualstudio.com/api)
- [扩展示例](https://github.com/microsoft/vscode-extension-samples)

### Swift Testing 框架
- [Swift Testing 文档](https://developer.apple.com/documentation/testing)
- [Swift.org Testing](https://github.com/apple/swift-testing)

### TypeScript
- [TypeScript 官方文档](https://www.typescriptlang.org/docs/)

---

## 🤝 参与贡献

这个项目是开源的！欢迎：

- 🐛 报告 Bug
- 💡 提出新功能建议
- 🔧 提交代码改进
- 📖 完善文档

---

## 🎉 现在就开始吧！

1. **按 F5** 启动扩展开发模式
2. **打开 Leetcode 项目**
3. **打开任何测试文件**
4. **点击 ▶ Run Test 按钮**
5. **享受类 Xcode 的测试体验！**

---

## 📞 联系方式

如有问题或建议，欢迎：
- 在项目中提 Issue
- 查看文档获取更多信息
- 阅读源代码了解实现细节

---

**祝您测试愉快！🚀**

Made with ❤️ for Swift developers who love VS Code/Cursor

