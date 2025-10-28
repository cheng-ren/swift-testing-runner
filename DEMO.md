# 🎬 使用演示

## 效果预览

### 1️⃣ 打开包含测试的 Swift 文件

打开您的测试文件，例如：
```
Leetcode/所有题目/236. 二叉树的最近公共祖先/二叉树的最近公共祖先.swift
```

### 2️⃣ 查看 CodeLens 按钮

在每个 `@Test` 函数上方会显示可点击的按钮：

```swift
@Suite(.tags(.树))
struct 二叉树的最近公共祖先 {
    
    // ⬇️ 这里会显示: [▶ Run Test] [⚙ Debug]
    @Test func testUnit0() {
        let node3 = TreeNode(3)
        let node5 = TreeNode(5)
        let node1 = TreeNode(1)
        // ... 更多测试代码
        
        let ret = Solution0().lowestCommonAncestor(root, node0, node8)
        #expect(ret?.val == 1)
    }
    
    // ⬇️ 每个测试函数都有独立的运行按钮
    @Test func testUnit1() {
        // 另一个测试...
    }
    
    // ⬇️ 异步测试也支持
    @Test func showProblem() async throws {
        showMarkdown(#filePath)
    }
}
```

### 3️⃣ 点击运行按钮

点击 **[▶ Run Test]** 按钮后：

#### 输出面板自动打开
```
Running test: 二叉树的最近公共祖先.testUnit0
────────────────────────────────────────────────────────────
Command: xcodebuild test -project "Leetcode.xcodeproj" -scheme LeetcodeTest -destination 'platform=macOS' -only-testing:LeetcodeTest/二叉树的最近公共祖先/testUnit0

Testing started
Test suite '二叉树的最近公共祖先' started on 'My Mac - xctest (12345)'

▶ Test 'testUnit0()' started
  Duration: 0.012 seconds
  Result: passed
✅ Test 'testUnit0()' passed (0.012 seconds)

Test suite '二叉树的最近公共祖先' passed at 2025-10-28 11:22:37
  Executed 1 test, with 0 failures (0 unexpected) in 0.012 (0.013) seconds

** TEST SUCCEEDED **

────────────────────────────────────────────────────────────
Test completed in 2.34s
```

#### 状态栏显示结果

底部状态栏会显示：
- 🔄 运行中: `⟳ Running test...`
- ✅ 成功: `✓ Test passed (2.34s)` （绿色）
- ❌ 失败: `✗ Test failed` （红色）

#### 弹出通知

成功时：
```
✅ testUnit0 passed in 2.34s
```

失败时：
```
❌ testUnit0 failed
```

### 4️⃣ 查看测试失败详情

如果测试失败，输出面板会显示详细错误：

```
Running test: 二叉树的最近公共祖先.testUnit0
────────────────────────────────────────────────────────────
Command: xcodebuild test ...

Testing started
Test suite '二叉树的最近公共祖先' started

▶ Test 'testUnit0()' started
  
  ❌ Expectation failed
  ├─ Expected: 1
  ├─ Actual: 3
  └─ Location: 二叉树的最近公共祖先.swift:100
  
✗ Test 'testUnit0()' failed (0.015 seconds)

** TEST FAILED **

────────────────────────────────────────────────────────────
Test completed in 2.45s
```

### 5️⃣ 运行所有测试

使用命令面板（`Cmd+Shift+P`）：
1. 输入 "Swift Testing"
2. 选择 "Swift Testing Runner: Run All Tests"
3. 所有测试依次执行

输出示例：
```
Running all tests...
────────────────────────────────────────────────────────────

Testing started
Test suite 'All tests' started

Suite '两数之和' - 2 tests
  ✅ testUnit0 passed (0.003s)
  ✅ testUnit1 passed (0.002s)

Suite '二叉树的最近公共祖先' - 2 tests
  ✅ testUnit0 passed (0.012s)
  ✅ showProblem passed (0.005s)

Suite '反转链表' - 1 test
  ✅ testUnit0 passed (0.004s)

** ALL TESTS PASSED **

Total: 5 tests, 5 passed, 0 failed in 3.21s
```

## 🎯 使用技巧

### 快捷操作

1. **快速运行最近的测试**
   - 点击状态栏的测试状态
   - 再次运行上次的测试

2. **使用键盘快捷键**
   - 可以在 Keyboard Shortcuts 中为命令绑定快捷键
   - 例如: `Cmd+R` 绑定到 "Run Test"

3. **输出面板管理**
   - 输出面板会自动打开
   - 可以固定面板 (Pin) 以保持可见
   - 使用 `Cmd+K` 清空输出

### 工作流建议

#### 1. TDD 工作流
```
1. 编写测试 → 点击运行 → 测试失败 ❌
2. 实现功能 → 点击运行 → 测试失败 ❌
3. 修复代码 → 点击运行 → 测试通过 ✅
4. 重构代码 → 点击运行 → 测试通过 ✅
```

#### 2. 调试工作流
```
1. 测试失败
2. 查看输出面板的错误信息
3. 在代码中设置断点
4. 点击 [⚙ Debug] 按钮（即将支持）
5. 单步调试定位问题
```

#### 3. 批量测试工作流
```
1. 修改了公共代码（如 TreeNode）
2. 运行所有测试确保没有破坏现有功能
3. 查看哪些测试失败
4. 逐个修复失败的测试
```

## 📊 性能提示

### 快速运行
- 单个测试通常 2-3 秒
- 使用 `-quiet` 参数减少输出（已内置）
- 第二次运行会更快（Xcode 缓存）

### 节省时间
- 优先运行单个测试而不是全部
- 使用测试套件（Suite）组织相关测试
- 失败时立即停止（可配置）

## 🆚 对比 Xcode

### 相似点
✅ 点击按钮运行测试  
✅ 实时查看测试输出  
✅ 显示测试通过/失败状态  
✅ 支持 Swift Testing 框架  

### 差异点
❌ 没有图形化测试导航器（规划中）  
❌ 没有测试覆盖率视图（规划中）  
❌ 调试功能待完善  

### 优势
✅ 在 Cursor 中无缝集成  
✅ 可自定义配置  
✅ 支持 SPM 项目  
✅ 轻量级，启动快  

## 🎓 实战示例

### 示例 1: 快速验证算法

```swift
@Suite
struct 两数之和 {
    @Test func testExample1() {
        let nums = [2, 7, 11, 15]
        let target = 9
        let result = Solution().twoSum(nums, target)
        #expect(result == [0, 1])
    }
    // 点击运行，立即看到结果！
}
```

### 示例 2: 测试边界条件

```swift
@Suite
struct 链表测试 {
    @Test func testEmptyList() {
        let result = Solution().reverseList(nil)
        #expect(result == nil)
    }
    
    @Test func testSingleNode() {
        let node = ListNode(1)
        let result = Solution().reverseList(node)
        #expect(result?.val == 1)
    }
    // 分别运行每个测试，快速定位问题
}
```

### 示例 3: 异步测试

```swift
@Suite
struct 异步操作 {
    @Test func loadData() async throws {
        let data = await fetchData()
        #expect(data.count > 0)
    }
    // 异步测试也能轻松运行
}
```

## 💡 小贴士

1. **命名规范**
   - 测试函数使用描述性名称
   - 例如: `testEmptyArray()` 而不是 `test1()`

2. **组织测试**
   - 使用 `@Suite` 按功能分组
   - 相关测试放在同一个 Suite 中

3. **快速反馈**
   - 修改代码后立即运行相关测试
   - 不要等到提交前才运行测试

4. **查看日志**
   - 在测试中使用 `print()` 输出调试信息
   - 输出会显示在面板中

## 🎉 开始使用

现在，您可以像在 Xcode 中一样，享受一键运行测试的便利了！

Have fun testing! 🚀

