# @Suite 运行功能

## ✨ 新功能

现在可以在 `@Suite` 上点击运行整个测试套件的所有测试！

---

## 📖 使用示例

### 代码示例

```swift
import Testing

@Suite
struct MyTests {
    @Test func testOne() {
        #expect(1 + 1 == 2)
    }
    
    @Test func testTwo() {
        #expect(2 + 2 == 4)
    }
    
    @Test func testThree() {
        #expect(3 + 3 == 6)
    }
}
```

### 显示效果

```
▶▶ Run Suite
@Suite
struct MyTests {
    ▶ Run Test | ⚙ Debug
    @Test func testOne() { ... }
    
    ▶ Run Test | ⚙ Debug
    @Test func testTwo() { ... }
    
    ▶ Run Test | ⚙ Debug
    @Test func testThree() { ... }
}
```

---

## 🎯 功能对比

### 单个测试 (`@Test`)
- 按钮：`▶ Run Test` | `⚙ Debug`
- 功能：只运行这一个测试

### 测试套件 (`@Suite`)
- 按钮：`▶▶ Run Suite`
- 功能：运行套件中的所有测试

---

## 💡 实际效果

### 点击 `▶▶ Run Suite` 后

**输出示例：**
```
Running suite: MyTests
────────────────────────────────────────────────────────────
📦 Project: MyProject.xcodeproj
🎯 Scheme: MyProjectTest
Command: xcodebuild test -project "MyProject.xcodeproj" -scheme MyProjectTest -destination 'platform=macOS' -only-testing:MyProjectTest/MyTests

✅ Suite passed in 3.45s
────────────────────────────────────────────────────────────
```

这会运行 `MyTests` 中的所有三个测试（testOne、testTwo、testThree）。

---

## 🔧 技术实现

### Xcode 项目
```bash
xcodebuild test -project "Project.xcodeproj" \
  -scheme Scheme \
  -destination 'platform=macOS' \
  -only-testing:Scheme/SuiteName
```

### Swift Package Manager
```bash
swift test --filter SuiteName
```

---

## 📝 对比总结

| 功能 | 按钮 | 运行内容 | 命令 |
|------|------|----------|------|
| 单个测试 | `▶ Run Test` | 运行一个测试方法 | `-only-testing:Scheme/Suite/Test` |
| 测试套件 | `▶▶ Run Suite` | 运行套件所有测试 | `-only-testing:Scheme/Suite` |
| 全部测试 | 命令面板 | 运行项目所有测试 | 不加 `-only-testing` |

---

## 🎉 使用场景

### 适合用 `▶▶ Run Suite`：
- ✅ 修改了某个类或模块，想快速测试该模块的所有测试
- ✅ 重构后验证一组相关测试
- ✅ 比运行全部测试快，比单个测试更全面

### 适合用 `▶ Run Test`：
- ✅ 只想测试某个具体功能
- ✅ TDD 开发时频繁运行单个测试
- ✅ 调试特定失败的测试

---

## 🔄 更新方法

```bash
# 卸载旧版本
code --uninstall-extension rencheng.swift-testing-runner

# 安装新版本
code --install-extension /Users/yiche/Documents/GitHub/swift-testing-runner/swift-testing-runner-0.1.0.vsix

# 重新加载窗口
# Cmd+Shift+P > "Reload Window"
```

更新后，在 `@Suite` 行上就能看到 `▶▶ Run Suite` 按钮了！

