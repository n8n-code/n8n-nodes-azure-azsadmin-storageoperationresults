import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureAzsadminStorageoperationresultsApi implements ICredentialType {
        name = 'N8nDevAzureAzsadminStorageoperationresultsApi';

        displayName = 'Azure Azsadmin Storageoperationresults API';

        icon: Icon = { light: 'file:../nodes/AzureAzsadminStorageoperationresults/azure-azsadmin-storageoperationresults.png', dark: 'file:../nodes/AzureAzsadminStorageoperationresults/azure-azsadmin-storageoperationresults.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Azsadmin Storageoperationresults API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
