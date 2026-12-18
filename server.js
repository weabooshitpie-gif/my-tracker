const express = require('express');
const app = express();
app.use(express.json());

let logs = [];

app.post('/track', (req, res) => {
  logs.push({ session: req.body.session, ts: new Date().toISOString() });
  res.json({ ok: true });
});

app.get('/logs', (req, res) => {
  res.json(logs);
});

const port = process.env.PORT || 10000;
app.listen(port, '0.0.0.0', () => console.log("Running"));   