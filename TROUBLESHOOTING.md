# 故障排查指南

## 问题：安装后没有显示运行按钮

### 可能的原因和解决方法

#### 1️⃣ **文件语言模式不正确**

**检查方法：**
- 查看 VSCode/Cursor 右下角的语言模式
- 应该显示为 "Swift"

**解决方法：**
- 点击右下角的语言模式
- 选择 "Swift"
- 或者确保文件扩展名为 `.swift`

---

#### 2️⃣ **需要重新加载窗口**

**解决方法：**
1. 按 `Cmd+Shift+P` 打开命令面板
2. 输入 "Reload Window"
3. 选择 "Developer: Reload Window"

---

#### 3️⃣ **测试代码格式不符合要求**

插件会识别以下格式的测试：

✅ **支持的格式：**

```swift
// 格式 1: 有 @Suite 的测试
@Suite
struct MyTests {
    @Test func testSomething() {
        // 测试代码
    }
}

// 格式 2: 没有 @Suite 但有 struct/class
struct MyTests {
    @Test func testSomething() {
        // 测试代码
    }
}

// 格式 3: 直接的 @Test（最新版本支持）
@Test func testSomething() {
    // 测试代码
}
```

❌ **不支持的格式：**

```swift
// XCTest 格式（传统测试框架）
class MyTests: XCTestCase {
    func testSomething() {  // 缺少 @Test 注解
        // 不会显示按钮
    }
}
```

**关键要求：**
- 必须有 `@Test` 注解
- `@Test` 和 `func` 之间可以有空格
- 函数名后必须有括号 `()`

---

#### 4️⃣ **插件未激活**

**检查方法：**
1. 按 `Cmd+Shift+X` 打开扩展面板
2. 搜索 "Swift Testing Runner"
3. 确认插件已启用（不是禁用状态）

**解决方法：**
- 如果显示"禁用"，点击"启用"按钮
- 重启 VSCode/Cursor

---

#### 5️⃣ **查看插件输出日志**

**步骤：**
1. 按 `Cmd+Shift+U` 打开输出面板
2. 在右侧下拉菜单中选择 "Swift Testing Runner"
3. 查看是否有错误信息

---

#### 6️⃣ **CodeLens 功能被禁用**

**检查方法：**
打开设置（`Cmd+,`），搜索 "editor.codeLens"

**解决方法：**
确保 `editor.codeLens` 设置为 `true`

---

### 完整的重装步骤

如果上面的方法都不行，尝试完全重装：

```bash
# 1. 卸载旧版本
code --uninstall-extension rencheng.swift-testing-runner

# 2. 重启 VSCode/Cursor

# 3. 安装新版本
code --install-extension /Users/yiche/Documents/GitHub/swift-testing-runner/swift-testing-runner-0.1.0.vsix

# 4. 再次重启 VSCode/Cursor
```

---

### 测试示例文件

创建一个测试文件 `test.swift`：

```swift
import Testing

@Suite
struct MyTests {
    @Test func example() {
        #expect(1 + 1 == 2)
    }
}
```

保存后，应该在 `@Test func example()` 上方看到：

```
▶ Run Test | ⚙ Debug
```

---

### 仍然无法解决？

请检查以下信息并报告问题：

1. **VSCode/Cursor 版本**：帮助 > 关于
2. **文件内容**：分享您的测试文件代码
3. **输出日志**：从"Swift Testing Runner"输出面板复制日志
4. **语言模式**：右下角显示的语言

将这些信息发送给开发者以获得帮助。

