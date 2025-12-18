const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const bcrypt = require('bcrypt');
const path = require('path');

const app = express();
const PORT = 3000;

const dbConfig = {
  host: '',
  user: '',
  password: '',
  port: 5432
};

const dbName = '';
const tableName = '';

let pool;

app.use(bodyParser.json());
app.use(express.static('public'));

async function initializeDatabase() {
  pool = new Pool({ ...dbConfig, database: dbName });
}

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/login.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/landing.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'landing.html'));
});

app.post('/api/register', async (req, res) => {
  if (!pool) {
    return res.status(500).json({ success: false, message: 'Database not runingg' });
  }

  const { username, password, names, email, address, dob } = req.body;

  if (!username || !password || !names || !email || !address || !dob) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  if (password.length < 5) {
    return res.status(400).json({ success: false, message: 'Password must be at least 5 characters' });
  }

  const client = await pool.connect();

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `
      INSERT INTO ${tableName} (username, password, names, email, address, dob)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING id
    `;

    const result = await client.query(query, [
      username,
      hashedPassword,
      names,
      email,
      address,
      dob
    ]);

    res.json({ success: true, message: 'Registration OK', id: result.rows[0].id });
  } catch (error) {
    res.status(500).json({ success: false, message: 'ErroR' });
  } finally {
    client.release();
  }
});

app.post('/api/login', async (req, res) => {
  if (!pool) {
    return res.status(500).json({ success: false, message: 'Database ERR' });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'all fields are required' });
  }

  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT id, username, password, names, email, address, dob FROM ${tableName} WHERE username = $1`,
      [username]
    );

    if (result.rows.length === 0) {
      return res.json({ success: false, message: 'Invalid credentials' });
    }

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (match) {
      delete user.password;
      res.json({ success: true, user });
    } else {
      res.json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'ERR' });
  } finally {
    client.release();
  }
});

async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}
startServer();

