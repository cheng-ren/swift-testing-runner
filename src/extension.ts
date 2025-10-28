import * as vscode from 'vscode';
import { SwiftTestCodeLensProvider } from './testCodeLens';
import { SwiftTestRunner } from './testRunner';

let outputChannel: vscode.OutputChannel;

export function activate(context: vscode.ExtensionContext) {
    console.log('Swift Testing Runner extension is now active!');

    // 创建输出通道
    outputChannel = vscode.window.createOutputChannel('Swift Testing Runner');
    
    // 创建测试运行器
    const testRunner = new SwiftTestRunner(outputChannel);
    
    // 注册 CodeLens 提供者
    const codeLensProvider = new SwiftTestCodeLensProvider(testRunner);
    context.subscriptions.push(
        vscode.languages.registerCodeLensProvider(
            { language: 'swift', scheme: 'file' },
            codeLensProvider
        )
    );

    // 注册命令
    context.subscriptions.push(
        vscode.commands.registerCommand('swift-testing-runner.runTest', async (args) => {
            await testRunner.runTest(args.testName, args.suiteName, args.filePath);
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('swift-testing-runner.runSuite', async (args) => {
            await testRunner.runSuite(args.suiteName, args.filePath);
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('swift-testing-runner.debugTest', async (args) => {
            vscode.window.showInformationMessage('Debug functionality coming soon!');
        })
    );

    context.subscriptions.push(
        vscode.commands.registerCommand('swift-testing-runner.runAllTests', async () => {
            await testRunner.runAllTests();
        })
    );

    // 监听配置变化
    context.subscriptions.push(
        vscode.workspace.onDidChangeConfiguration(e => {
            if (e.affectsConfiguration('swiftTestingRunner')) {
                vscode.window.showInformationMessage('Swift Testing Runner configuration updated');
            }
        })
    );
}

export function deactivate() {
    if (outputChannel) {
        outputChannel.dispose();
    }
}

