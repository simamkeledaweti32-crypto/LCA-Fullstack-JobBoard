const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// GET all jobs
app.get('/jobs', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM jobs ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new job
app.post('/jobs', async (req, res) => {
  try {
    const { title, company, location, description } = req.body;
    const [result] = await pool.query(
      'INSERT INTO jobs (title, company, location, description) VALUES (?,?,?,?)',
      [title, company, location, description]
    );
    res.status(201).json({ id: result.insertId,...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update job
app.put('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, company, location, description } = req.body;
    await pool.query(
      'UPDATE jobs SET title=?, company=?, location=?, description=? WHERE id=?',
      [title, company, location, description, id]
    );
    res.json({ id,...req.body });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE job
app.delete('/jobs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM jobs WHERE id=?', [id]);
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
