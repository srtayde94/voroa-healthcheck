const express = require('express');

const app = express();

// Port container se aata hai - PORT env var. Kabhi hardcode nahi karna.
const PORT = process.env.PORT || 3000;

// Health check ke liye simple root route
app.get('/', (req, res) => {
  res.send('Voroa healthcheck OK ✅');
});

// 0.0.0.0 pe listen - localhost/127.0.0.1 pe NAHI, warna container ke bahar se
// health check reach hi nahi karega aur app "unhealthy" mark ho jayega.
app.listen(PORT, '0.0.0.0', () => {
  console.log(`voroa-healthcheck listening on 0.0.0.0:${PORT}`);
});
