const express = require('express');
const cors    = require('cors');
const path    = require('path');

const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname)); // serve dashboard.html

// State awal semua node
let nodeState = [
  { node_id: 1, smoke: 0, led: 0 },
  { node_id: 2, smoke: 0, led: 0 },
  { node_id: 3, smoke: 0, led: 0 },
  { node_id: 4, smoke: 0, led: 0 },
];

// Bridge node POST data ke sini
app.post('/api/data', (req, res) => {
  const { nodes } = req.body;
  if (!Array.isArray(nodes)) return res.status(400).json({ error: 'invalid' });

  nodes.forEach(n => {
    const idx = nodeState.findIndex(s => s.node_id === n.node_id);
    if (idx !== -1) {
      nodeState[idx].smoke = n.smoke;
      nodeState[idx].led   = n.led;
    }
  });

  console.log('[UPDATE]', JSON.stringify(nodeState));
  res.json({ ok: true });
});

// Dashboard GET status
app.get('/api/status', (req, res) => {
  res.json({ nodes: nodeState });
});

// Serve dashboard
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`\nArtEvac Dashboard Server berjalan di:`);
  console.log(`  http://localhost:${PORT}`);
  console.log(`\nGanti SERVER_IP di bridge_node.ino dengan IP komputer ini.`);
  console.log(`Cari IP komputer kamu dengan: ipconfig (Windows) atau ifconfig (Linux/Mac)\n`);
});