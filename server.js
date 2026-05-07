const express = require('express');
const path = require('path');
const app = express();

// Static assets (HTML, CSS, JS, etc.)
app.use(express.static(path.join(__dirname, 'public'), {
  // Don't cache index.html so dashboard updates land instantly on refresh.
  setHeaders(res, p) {
    if (p.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache');
  },
}));

// Healthcheck
app.get('/health', (req, res) => res.json({ ok: true, t: new Date().toISOString() }));

// SPA fallback: serve index.html for everything that isn't a static asset.
// Returns 404 for unknown /api/* paths so the dashboard JS doesn't try to parse HTML as JSON.
app.get('/api/*', (req, res) => res.status(404).json({ error: 'no such endpoint' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[dashboard] listening on ${PORT}`));
