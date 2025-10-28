import * as vscode from 'vscode';
import { SwiftTestRunner } from './testRunner';

interface TestInfo {
    name: string;
    suiteName: string;
    line: number;
}

interface SuiteInfo {
    name: string;
    line: number;
}

export class SwiftTestCodeLensProvider implements vscode.CodeLensProvider {
    private _onDidChangeCodeLenses: vscode.EventEmitter<void> = new vscode.EventEmitter<void>();
    public readonly onDidChangeCodeLenses: vscode.Event<void> = this._onDidChangeCodeLenses.event;

    constructor(private testRunner: SwiftTestRunner) {}

    public refresh(): void {
        this._onDidChangeCodeLenses.fire();
    }

    public provideCodeLenses(
        document: vscode.TextDocument,
        token: vscode.CancellationToken
    ): vscode.CodeLens[] | Thenable<vscode.CodeLens[]> {
        const codeLenses: vscode.CodeLens[] = [];
        const { tests, suites } = this.findTestsAndSuites(document);

        // 为 @Suite 添加 CodeLens
        for (const suite of suites) {
            const range = new vscode.Range(suite.line, 0, suite.line, 0);
            
            // 运行整个 Suite 的按钮
            codeLenses.push(
                new vscode.CodeLens(range, {
                    title: '▶▶ Run Suite',
                    tooltip: `Run all tests in ${suite.name}`,
                    command: 'swift-testing-runner.runSuite',
                    arguments: [{
                        suiteName: suite.name,
                        filePath: document.uri.fsPath
                    }]
                })
            );
        }

        // 为 @Test 添加 CodeLens
        for (const test of tests) {
            const range = new vscode.Range(test.line, 0, test.line, 0);
            
            // 运行单个测试按钮
            codeLenses.push(
                new vscode.CodeLens(range, {
                    title: '▶ Run Test',
                    tooltip: `Run ${test.name}`,
                    command: 'swift-testing-runner.runTest',
                    arguments: [{
                        testName: test.name,
                        suiteName: test.suiteName,
                        filePath: document.uri.fsPath
                    }]
                })
            );

            // 调试按钮
            codeLenses.push(
                new vscode.CodeLens(range, {
                    title: '⚙ Debug',
                    tooltip: `Debug ${test.name}`,
                    command: 'swift-testing-runner.debugTest',
                    arguments: [{
                        testName: test.name,
                        suiteName: test.suiteName,
                        filePath: document.uri.fsPath
                    }]
                })
            );
        }

        return codeLenses;
    }

    /**
     * 在 Swift 文件中查找测试和测试套件
     * 支持 Swift Testing 框架的 @Test 和 @Suite 注解
     */
    private findTestsAndSuites(document: vscode.TextDocument): { tests: TestInfo[], suites: SuiteInfo[] } {
        const tests: TestInfo[] = [];
        const suites: SuiteInfo[] = [];
        const text = document.getText();
        const lines = text.split('\n');

        let currentSuite: string | null = null;

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            // 查找 @Suite 定义
            const suiteMatch = line.match(/@Suite.*?(?:struct|class)\s+(\S+)/);
            if (suiteMatch) {
                currentSuite = suiteMatch[1];
                suites.push({
                    name: currentSuite,
                    line: i
                });
                continue;
            }

            // 也尝试查找没有 @Suite 的 struct/class
            if (!currentSuite) {
                const structMatch = line.match(/(?:struct|class)\s+(\w+)/);
                if (structMatch) {
                    currentSuite = structMatch[1];
                }
            }

            // 查找 @Test 函数
            // 支持格式: @Test func testName()
            const testMatch = line.match(/@Test\s+func\s+(\w+)\s*\(/);
            if (testMatch) {
                // 如果没有找到 suite，使用文件名作为 suite 名
                const suiteName = currentSuite || document.fileName.split('/').pop()?.replace('.swift', '') || 'Tests';
                tests.push({
                    name: testMatch[1],
                    suiteName: suiteName,
                    line: i
                });
            }
        }

        return { tests, suites };
    }
}

