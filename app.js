const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Soma Care backend is running');
});

const PORT = process.env.PORT || 5432;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // requis pour Supabase
  },
});

// Exemple de test de connexion
pool.connect()
  .then(() => console.log('Connecté à Supabase PostgreSQL ✅'))
  .catch(err => console.error('Erreur de connexion ❌', err));