import {
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

export class Selectel implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Selectel',
		name: 'selectel',
		icon: 'file:selectel.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description: 'Consume Selectel API',
		defaults: {
			name: 'Selectel',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'selectelApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://api.selectel.ru',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Get Balance',
						value: 'getBalance',
						action: 'Get balance',
						routing: {
							request: {
								method: 'GET',
								url: '/v3/balances',
							},
						},
					},
					{
						name: 'Get Billing Prediction',
						value: 'getPrediction',
						action: 'Get billing prediction',
						routing: {
							request: {
								method: 'GET',
								url: '/v2/billing/prediction',
							},
						},
					},
					{
						name: 'Get Dedicated Servers',
						value: 'getServers',
						action: 'Get dedicated servers',
						routing: {
							request: {
								method: 'GET',
								url: '/servers/v2/resource',
							},
						},
					},
				],
				default: 'getBalance',
			},
		],
	};
}

