const express = require('express');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', usersEndpoint: '/api/users' });
});

app.get('/api/users', (req, res) => {
  res.json(db.users);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});