import * as vscode from 'vscode';
import * as path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export class SwiftTestRunner {
    private statusBarItem: vscode.StatusBarItem;

    constructor(private outputChannel: vscode.OutputChannel) {
        this.statusBarItem = vscode.window.createStatusBarItem(
            vscode.StatusBarAlignment.Left,
            100
        );
    }

    /**
     * 运行单个测试
     */
    public async runTest(testName: string, suiteName: string, filePath: string): Promise<void> {
        this.outputChannel.clear();
        this.outputChannel.show(true);
        
        this.outputChannel.appendLine(`Running test: ${suiteName}.${testName}`);
        this.outputChannel.appendLine('─'.repeat(60));

        try {
            this.updateStatusBar('$(sync~spin) Running test...', true);

            const projectInfo = await this.findProjectInfo(filePath);
            const command = this.buildTestCommand(projectInfo, suiteName, testName);

            this.outputChannel.appendLine(`Command: ${command}\n`);

            const startTime = Date.now();
            const { stdout, stderr } = await execAsync(command, {
                cwd: projectInfo.workspaceRoot,
                maxBuffer: 10 * 1024 * 1024 // 10MB
            });

            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            // 检查测试是否成功
            const success = stdout.includes('TEST SUCCEEDED') || 
                          stdout.includes('Test session completed') ||
                          stdout.includes('passed');

            if (success) {
                this.outputChannel.appendLine(`✅ Test passed in ${duration}s`);
                this.updateStatusBar(`$(check) Test passed (${duration}s)`, false);
                vscode.window.showInformationMessage(
                    `✅ ${testName} passed in ${duration}s`
                );
            } else {
                this.outputChannel.appendLine(`❌ Test failed`);
                
                // 只输出错误相关的信息
                const errorInfo = this.extractErrorInfo(stdout, stderr);
                if (errorInfo) {
                    this.outputChannel.appendLine('\n📋 Error Details:');
                    this.outputChannel.appendLine(errorInfo);
                }
                
                this.updateStatusBar(`$(x) Test failed`, false);
                vscode.window.showErrorMessage(`❌ ${testName} failed`);
            }

            this.outputChannel.appendLine('─'.repeat(60));

        } catch (error: any) {
            this.updateStatusBar('$(x) Test failed', false);
            this.outputChannel.appendLine(`\n❌ Error: ${error.message}`);
            
            if (error.stdout) {
                this.outputChannel.appendLine('\nOutput:');
                this.outputChannel.appendLine(error.stdout);
            }
            if (error.stderr) {
                this.outputChannel.appendLine('\nError:');
                this.outputChannel.appendLine(error.stderr);
            }

            vscode.window.showErrorMessage(`Failed to run test: ${error.message}`);
        }
    }

    /**
     * 运行整个测试套件
     */
    public async runSuite(suiteName: string, filePath: string): Promise<void> {
        this.outputChannel.clear();
        this.outputChannel.show(true);
        
        this.outputChannel.appendLine(`Running suite: ${suiteName}`);
        this.outputChannel.appendLine('─'.repeat(60));

        try {
            this.updateStatusBar('$(sync~spin) Running suite...', true);

            const projectInfo = await this.findProjectInfo(filePath);
            const command = this.buildTestCommand(projectInfo, suiteName);

            this.outputChannel.appendLine(`Command: ${command}\n`);

            const startTime = Date.now();
            const { stdout, stderr } = await execAsync(command, {
                cwd: projectInfo.workspaceRoot,
                maxBuffer: 10 * 1024 * 1024
            });

            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            // 检查测试是否成功
            const success = stdout.includes('TEST SUCCEEDED') || 
                          stdout.includes('Test session completed') ||
                          stdout.includes('passed');

            if (success) {
                this.outputChannel.appendLine(`✅ Suite passed in ${duration}s`);
                this.updateStatusBar(`$(check) Suite passed (${duration}s)`, false);
                vscode.window.showInformationMessage(
                    `✅ ${suiteName} passed in ${duration}s`
                );
            } else {
                this.outputChannel.appendLine(`❌ Suite failed`);
                
                // 只输出错误相关的信息
                const errorInfo = this.extractErrorInfo(stdout, stderr);
                if (errorInfo) {
                    this.outputChannel.appendLine('\n📋 Error Details:');
                    this.outputChannel.appendLine(errorInfo);
                }
                
                this.updateStatusBar(`$(x) Suite failed`, false);
                vscode.window.showErrorMessage(`❌ ${suiteName} failed`);
            }

            this.outputChannel.appendLine('─'.repeat(60));

        } catch (error: any) {
            this.updateStatusBar('$(x) Suite failed', false);
            this.outputChannel.appendLine(`\n❌ Error: ${error.message}`);
            
            if (error.stdout) {
                this.outputChannel.appendLine('\nOutput:');
                this.outputChannel.appendLine(error.stdout);
            }
            if (error.stderr) {
                this.outputChannel.appendLine('\nError:');
                this.outputChannel.appendLine(error.stderr);
            }

            vscode.window.showErrorMessage(`Failed to run suite: ${error.message}`);
        }
    }

    /**
     * 运行所有测试
     */
    public async runAllTests(): Promise<void> {
        this.outputChannel.clear();
        this.outputChannel.show(true);
        
        this.outputChannel.appendLine('Running all tests...');
        this.outputChannel.appendLine('─'.repeat(60));

        try {
            this.updateStatusBar('$(sync~spin) Running all tests...', true);

            const workspaceFolder = vscode.workspace.workspaceFolders?.[0];
            if (!workspaceFolder) {
                throw new Error('No workspace folder found');
            }

            const projectInfo = await this.findProjectInfo(workspaceFolder.uri.fsPath);
            const command = this.buildTestCommand(projectInfo);

            this.outputChannel.appendLine(`Command: ${command}\n`);

            const startTime = Date.now();
            const { stdout, stderr } = await execAsync(command, {
                cwd: projectInfo.workspaceRoot,
                maxBuffer: 10 * 1024 * 1024
            });

            const duration = ((Date.now() - startTime) / 1000).toFixed(2);

            const success = stdout.includes('TEST SUCCEEDED') || 
                          stdout.includes('Test session completed') ||
                          stdout.includes('passed');
            
            if (success) {
                this.outputChannel.appendLine(`✅ All tests passed in ${duration}s`);
                this.updateStatusBar(`$(check) All tests passed (${duration}s)`, false);
                vscode.window.showInformationMessage(`✅ All tests passed in ${duration}s`);
            } else {
                this.outputChannel.appendLine(`❌ Some tests failed`);
                
                // 只输出错误信息
                const errorInfo = this.extractErrorInfo(stdout, stderr);
                if (errorInfo) {
                    this.outputChannel.appendLine('\n📋 Error Details:');
                    this.outputChannel.appendLine(errorInfo);
                }
                
                this.updateStatusBar(`$(x) Tests failed`, false);
                vscode.window.showWarningMessage('❌ Some tests failed');
            }

            this.outputChannel.appendLine('─'.repeat(60));

        } catch (error: any) {
            this.updateStatusBar('$(x) Tests failed', false);
            this.outputChannel.appendLine(`\n❌ Error: ${error.message}`);
            vscode.window.showErrorMessage(`Failed to run tests: ${error.message}`);
        }
    }

    /**
     * 查找项目信息（.xcodeproj 或 Package.swift）
     */
    private async findProjectInfo(startPath: string): Promise<ProjectInfo> {
        const config = vscode.workspace.getConfiguration('swiftTestingRunner');
        
        // 从配置获取
        const configuredPath = config.get<string>('projectPath');
        const configuredScheme = config.get<string>('scheme');

        let workspaceRoot: string;
        let projectPath: string | null = null;
        let projectType: 'xcode' | 'spm' = 'xcode';
        let scheme: string | null = configuredScheme || null;

        if (configuredPath) {
            projectPath = configuredPath;
            workspaceRoot = path.dirname(configuredPath);
        } else {
            // 自动检测
            const workspaceFolder = vscode.workspace.getWorkspaceFolder(
                vscode.Uri.file(startPath)
            );

            if (!workspaceFolder) {
                throw new Error('Could not find workspace folder');
            }

            workspaceRoot = workspaceFolder.uri.fsPath;

            // 方法1: 从当前文件向上查找
            projectPath = await this.searchUpwards(startPath);
            
            if (!projectPath) {
                // 方法2: 在工作区中全局搜索
                // 查找 .xcodeproj
                const xcodeprojFiles = await vscode.workspace.findFiles(
                    '**/*.xcodeproj',
                    '**/node_modules/**',
                    10 // 增加搜索数量
                );

                if (xcodeprojFiles.length > 0) {
                    projectPath = xcodeprojFiles[0].fsPath;
                } else {
                    // 查找 Package.swift
                    const packageFiles = await vscode.workspace.findFiles(
                        '**/Package.swift',
                        '**/node_modules/**',
                        10
                    );

                    if (packageFiles.length > 0) {
                        projectPath = packageFiles[0].fsPath;
                        projectType = 'spm';
                    }
                }
            }

            // 判断项目类型
            if (projectPath) {
                if (projectPath.endsWith('.xcodeproj')) {
                    projectType = 'xcode';
                    
                    // 尝试从项目名推断 scheme
                    if (!scheme) {
                        const projectName = path.basename(projectPath, '.xcodeproj');
                        scheme = projectName + 'Test'; // 猜测常见的测试 scheme 名称
                    }
                } else if (projectPath.endsWith('Package.swift')) {
                    projectType = 'spm';
                }
                
                this.outputChannel.appendLine(`📦 Project: ${path.basename(projectPath)}`);
                if (scheme) {
                    this.outputChannel.appendLine(`🎯 Scheme: ${scheme}`);
                }
            }
        }

        if (!projectPath) {
            this.outputChannel.appendLine('\n❌ 未找到项目文件！');
            this.outputChannel.appendLine('\n请在设置中手动配置项目路径：');
            this.outputChannel.appendLine('  "swiftTestingRunner.projectPath": "/path/to/YourProject.xcodeproj"');
            
            throw new Error('Could not find .xcodeproj or Package.swift in workspace');
        }

        return {
            workspaceRoot,
            projectPath,
            projectType,
            scheme
        };
    }

    /**
     * 提取错误信息
     */
    private extractErrorInfo(stdout: string, stderr: string): string {
        const errors: string[] = [];
        
        // 从 stderr 提取错误
        if (stderr) {
            const lines = stderr.split('\n');
            for (const line of lines) {
                if (line.includes('error:') || 
                    line.includes('failed:') || 
                    line.includes('FAILED') ||
                    line.includes('assertion failed') ||
                    line.includes('Expected:') ||
                    line.includes('Actual:')) {
                    errors.push(line.trim());
                }
            }
        }
        
        // 从 stdout 提取测试失败信息
        if (stdout) {
            const lines = stdout.split('\n');
            for (let i = 0; i < lines.length; i++) {
                const line = lines[i];
                
                // 查找失败的测试
                if (line.includes('✗') || 
                    line.includes('FAILED') ||
                    line.includes('failed') ||
                    line.includes('error:') ||
                    line.includes('Expectation failed')) {
                    
                    // 添加当前行
                    errors.push(line.trim());
                    
                    // 添加后续几行上下文
                    for (let j = i + 1; j < Math.min(i + 5, lines.length); j++) {
                        const contextLine = lines[j].trim();
                        if (contextLine && 
                            !contextLine.includes('Test suite') &&
                            !contextLine.includes('Executed')) {
                            errors.push(contextLine);
                        }
                    }
                }
            }
        }
        
        // 如果没有提取到具体错误，返回简单的失败信息
        if (errors.length === 0) {
            return 'Test failed. Check the full output for details.';
        }
        
        // 去重并限制行数
        const uniqueErrors = [...new Set(errors)];
        return uniqueErrors.slice(0, 20).join('\n');
    }

    /**
     * 从指定路径向上查找项目文件
     */
    private async searchUpwards(startPath: string): Promise<string | null> {
        const fs = require('fs').promises;
        let currentDir = path.dirname(startPath);
        const root = path.parse(currentDir).root;

        while (currentDir !== root) {
            try {
                // 读取当前目录的文件
                const files = await fs.readdir(currentDir);
                
                // 查找 .xcodeproj
                const xcodeprojFile = files.find((f: string) => f.endsWith('.xcodeproj'));
                if (xcodeprojFile) {
                    return path.join(currentDir, xcodeprojFile);
                }
                
                // 查找 Package.swift
                if (files.includes('Package.swift')) {
                    return path.join(currentDir, 'Package.swift');
                }
                
                // 向上一级目录
                const parentDir = path.dirname(currentDir);
                if (parentDir === currentDir) {
                    break; // 已到达根目录
                }
                currentDir = parentDir;
            } catch (error) {
                // 读取目录失败，继续向上
                break;
            }
        }

        return null;
    }

    /**
     * 构建测试命令
     */
    private buildTestCommand(
        projectInfo: ProjectInfo,
        suiteName?: string,
        testName?: string
    ): string {
        if (projectInfo.projectType === 'spm') {
            // Swift Package Manager
            let cmd = 'swift test';
            if (suiteName && testName) {
                cmd += ` --filter ${suiteName}.${testName}`;
            } else if (suiteName) {
                cmd += ` --filter ${suiteName}`;
            }
            return cmd;
        } else {
            // Xcode project
            let cmd = `xcodebuild test -project "${projectInfo.projectPath}"`;
            
            if (projectInfo.scheme) {
                cmd += ` -scheme ${projectInfo.scheme}`;
            }
            
            cmd += ` -destination 'platform=macOS'`;
            
            if (suiteName && testName) {
                // 运行单个测试
                cmd += ` -only-testing:${projectInfo.scheme}/${suiteName}/${testName}`;
            } else if (suiteName) {
                // 运行整个 Suite
                cmd += ` -only-testing:${projectInfo.scheme}/${suiteName}`;
            }
            
            return cmd;
        }
    }

    /**
     * 更新状态栏
     */
    private updateStatusBar(text: string, show: boolean): void {
        this.statusBarItem.text = text;
        if (show) {
            this.statusBarItem.show();
        } else {
            // 3秒后自动隐藏
            setTimeout(() => {
                this.statusBarItem.hide();
            }, 3000);
        }
    }
}

interface ProjectInfo {
    workspaceRoot: string;
    projectPath: string;
    projectType: 'xcode' | 'spm';
    scheme: string | null;
}

