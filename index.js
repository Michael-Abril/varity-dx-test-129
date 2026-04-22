const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ 
    status: 'live', 
    app: 'varity-dx-test-129',
    timestamp: new Date().toISOString(),
    message: 'VAR-129 post-push verification app'
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
