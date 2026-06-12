import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureAzsadminStorageoperationresults implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Azsadmin Storageoperationresults',
                name: 'N8nDevAzureAzsadminStorageoperationresults',
                icon: { light: 'file:./azure-azsadmin-storageoperationresults.png', dark: 'file:./azure-azsadmin-storageoperationresults.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Storage operation results.',
                defaults: { name: 'Azure Azsadmin Storageoperationresults' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAzsadminStorageoperationresultsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
