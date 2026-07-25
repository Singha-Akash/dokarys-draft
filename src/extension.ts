import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {

    console.log('Dokarys Draft activated.');

    const generateDocumentationCommand =
        vscode.commands.registerCommand(
            'dokarys-draft.generateDocumentation',
            () => {

                vscode.window.showInformationMessage(
                    'Dokarys Draft is ready.'
                );

            }
        );

    context.subscriptions.push(generateDocumentationCommand);

}

export function deactivate() {}
