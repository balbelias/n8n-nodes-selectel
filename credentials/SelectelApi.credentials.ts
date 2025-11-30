import {
	IAuthenticateGeneric,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class SelectelApi implements ICredentialType {
	name = 'selectelApi';
	displayName = 'Selectel API';
	documentationUrl = 'https://selectel.ru/en/';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: {
				password: true,
			},
			default: '',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-token': '={{$credentials.apiKey}}',
			},
		},
	};
}

