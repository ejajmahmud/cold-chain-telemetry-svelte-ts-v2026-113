const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        app: 'cold-chain-telemetry-svelte-ts-v2026-113',
        category: 'Logistics Cold Chain Telemetry',
        tech: 'TypeScript / SvelteKit App',
        status: 'active'
    });
});

app.listen(PORT, () => {
    console.log(`[cold-chain-telemetry-svelte-ts-v2026-113] Service listening on port ${PORT}`);
});
