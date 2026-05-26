const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'Rafi X TikTok Server Online!', version: '1.0.0' });
});

app.use('/proxy', async (req, res) => {
  try {
    const targetUrl = req.headers['x-target-url'];
    if (!targetUrl) return res.status(400).json({ error: 'No target URL' });

    const headers = { ...req.headers };
    delete headers['host'];
    delete headers['x-target-url'];

    headers['X-Frame-Rate'] = '60';
    headers['X-Video-Quality'] = 'lossless';
    headers['X-Compression'] = 'none';
    headers['X-Bitrate'] = 'max';
    headers['X-FPS-Force'] = '60';
    headers['X-Upload-Quality'] = 'original';

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: headers,
      body: req.method !== 'GET' ? req : undefined
    });

    const data = await response.buffer();
    res.status(response.status).send(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Rafi X TikTok Server running on port ${PORT}`);
});
