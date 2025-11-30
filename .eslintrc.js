module.exports = {
	root: true,
	env: {
		node: true,
		es6: true,
		jest: true,
	},
	parser: '@typescript-eslint/parser',
	parserOptions: {
		project: './tsconfig.json',
		sourceType: 'module',
	},
	plugins: ['n8n-nodes-base'],
	extends: [
		'eslint:recommended',
		'plugin:n8n-nodes-base/community',
		'plugin:@typescript-eslint/recommended',
	],
	rules: {
		// Add custom rules here if needed
	},
};

