const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const PORT = 3000

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'db_todolist',
    password: ''
});

// Get All Todos
app.get('/todos', (req, res) => {
    db.query('SELECT * FROM todos', (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

// Add Todos
app.post('/todos', (req, res) => {
    const { title, description, deadline, priority } = req.body;
    const sql = 'INSERT INTO todos (title, description, deadline, priority) VALUES (?, ?, ?, ?)';
    db.query(sql, [title, description, deadline, priority], (err, result) => {
        if (err) return res.status(500).json({ error: err });
        res.json({ id: result.insertId, title, description, deadline, priority, done: 0 });
    });
});

//Update Todos
app.put('/todos/:id', (req, res) => {
    const { id } = req.params;
    const { title, description, status, deadline, priority } = req.body;
    const sql = 'UPDATE todos SET title=?, description=?, status=?, deadline=?, priority=? WHERE id=?';
    db.query(sql, [title, description, status, deadline, priority, id], err => {
        if (err) return res.status(500).json({ error: err });
        res.json({ id, title, description, status, deadline, priority });
    });
});

//Delete Todos by id
app.delete('/todos/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM todos WHERE id=?', [id], err => {
        if (err) return res.status(500).json({ error: err });
        res.json({ success: true });
    });
});

//Run Server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});