const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Connect to SQLite file (creates it if missing)
const db = new sqlite3.Database('./products.db', (err) => {
    if (err) {
        console.error('Error opening database ' + err.message);
    } else {
        console.log('Connected to the SQLite database.');
        initDb();
    }
});

function initDb() {
    const schemaPath = path.join(__dirname, 'schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    // split commands by semicolon to run them individually
    const queries = schema.split(';');

    db.serialize(() => {
        queries.forEach((query) => {
            if (query.trim()) {
                db.run(query, (err) => {
                    if (err) {
                        // Ignoring errors for duplicates during re-runs for simplicity
                    }
                });
            }
        });
        console.log('Database initialized with schema and seed data.');
    });
}

module.exports = db;