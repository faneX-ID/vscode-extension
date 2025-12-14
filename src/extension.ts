import * as vscode from 'vscode';
import axios from 'axios';

export function activate(context: vscode.ExtensionContext) {
    console.log('faneX-ID Extension is now active!');

    // Register commands
    const createIntegrationCommand = vscode.commands.registerCommand('fanexid.createIntegration', async () => {
        const name = await vscode.window.showInputBox({
            prompt: 'Enter integration name',
            placeHolder: 'my_integration'
        });
        if (name) {
            vscode.window.showInformationMessage(`Creating integration: ${name}`);
            // Implementation would create integration structure
        }
    });

    const createWorkflowCommand = vscode.commands.registerCommand('fanexid.createWorkflow', async () => {
        const name = await vscode.window.showInputBox({
            prompt: 'Enter workflow name',
            placeHolder: 'my_workflow'
        });
        if (name) {
            vscode.window.showInformationMessage(`Creating workflow: ${name}`);
            // Implementation would create workflow structure
        }
    });

    const validateManifestCommand = vscode.commands.registerCommand('fanexid.validateManifest', async () => {
        const editor = vscode.window.activeTextEditor;
        if (editor && editor.document.fileName.endsWith('manifest.json')) {
            try {
                const content = editor.document.getText();
                JSON.parse(content);
                vscode.window.showInformationMessage('Manifest is valid!');
            } catch (e) {
                vscode.window.showErrorMessage(`Manifest validation failed: ${e}`);
            }
        } else {
            vscode.window.showWarningMessage('Please open a manifest.json file');
        }
    });

    const testIntegrationCommand = vscode.commands.registerCommand('fanexid.testIntegration', async () => {
        vscode.window.showInformationMessage('Running integration tests...');
        // Implementation would run tests
    });

    context.subscriptions.push(
        createIntegrationCommand,
        createWorkflowCommand,
        validateManifestCommand,
        testIntegrationCommand
    );
}

export function deactivate() {}

