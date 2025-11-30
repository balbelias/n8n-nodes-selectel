import { Selectel } from './Selectel.node';

describe('Selectel Node', () => {
	it('should have correct description', () => {
		const node = new Selectel();
		expect(node.description.displayName).toBe('Selectel');
		expect(node.description.name).toBe('selectel');
		expect(node.description.requestDefaults?.baseURL).toBe('https://api.selectel.ru');
	});

	it('should have correct operations', () => {
		const node = new Selectel();
		const operationParam = node.description.properties.find(p => p.name === 'operation');
		expect(operationParam).toBeDefined();
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const options = (operationParam as any).options;
		
		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const getBalance = options.find((o: any) => o.value === 'getBalance');
		expect(getBalance).toBeDefined();
		expect(getBalance.routing.request.url).toBe('/v3/balances');

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const getPrediction = options.find((o: any) => o.value === 'getPrediction');
		expect(getPrediction).toBeDefined();
		expect(getPrediction.routing.request.url).toBe('/v2/billing/prediction');

		// eslint-disable-next-line @typescript-eslint/no-explicit-any
		const getServers = options.find((o: any) => o.value === 'getServers');
		expect(getServers).toBeDefined();
		expect(getServers.routing.request.url).toBe('/servers/v2/resource');
	});
});

