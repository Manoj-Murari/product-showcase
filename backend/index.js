const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const db = require('./database');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(bodyParser.json());

// 1. GET /api/products (List with search/filter/pagination)
app.get('/api/products', (req, res) => {
    const { search = '', category = '', page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    let query = `SELECT * FROM products WHERE name LIKE ?`;
    let params = [`%${search}%`];

    if (category) {
        query += ` AND category = ?`;
        params.push(category);
    }

    query += ` LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    db.all(query, params, (err, rows) => {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            data: rows,
            page: parseInt(page),
            limit: parseInt(limit)
        });
    });
});

// 2. GET /api/products/:id (Details)
app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.get(`SELECT * FROM products WHERE id = ?`, [id], (err, row) => {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ data: row });
    });
});

// 3. POST /api/enquiries (Create Enquiry)
app.get('/api/enquiries', (req, res) => {
    db.all(`SELECT * FROM enquiries ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({ data: rows });
    });
});

// 4. GET /api/enquiries (Admin List)
app.post('/api/enquiries', (req, res) => {
    const { product_id, name, email, phone, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, Email and Message are required." });
    }

    const sql = `INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?,?,?,?,?)`;
    const params = [product_id, name, email, phone, message];

    db.run(sql, params, function (err) {
        if (err) {
            res.status(400).json({ error: err.message });
            return;
        }
        res.json({
            message: "Enquiry submitted successfully",
            id: this.lastID
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});