# n8n-nodes-selectel

This is an n8n community node. It lets you use [Selectel](https://selectel.ru/en/) API in your n8n workflows.

[Selectel](https://selectel.ru/en/) is a Russian cloud provider.

## Operations

This node supports the following operations:

*   **Get Balance**: Fetch current balance information (`/v3/balances`).
*   **Get Billing Prediction**: Fetch billing prediction (`/v2/billing/prediction`).
*   **Get Dedicated Servers**: Fetch dedicated servers information (`/servers/v2/resource`).

## Credentials

You need to create a **Selectel API** credential to use this node.

1.  Get your API Key from the Selectel Control Panel.
2.  In n8n, create a new credential of type **Selectel API**.
3.  Enter your **API Key**.

This will add the `X-token` header to all requests.

## Installation

### Community Node (Future)

Once published to npm, you can install it via:

1.  Go to **Settings > Community Nodes**.
2.  Select **Install**.
3.  Enter `n8n-nodes-selectel`.

### Local Development

To run this node locally for development:

1.  Clone this repository.
2.  Run `npm install` to install dependencies.
3.  Run `npm run build` to build the node.
4.  Link the node to your n8n installation:
    *   Stop n8n.
    *   In this node's directory: `npm link`
    *   In your n8n custom nodes directory (usually `~/.n8n/custom`): `npm link n8n-nodes-selectel`
    *   Start n8n.

## Testing

Run unit tests with:

```bash
npm test
```

## Resources

*   [n8n Community Nodes Documentation](https://docs.n8n.io/integrations/community-nodes/)
*   [Selectel API Documentation](https://developers.selectel.ru/)

