const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('./db/mia.db');

try {
db.exec(`
    CREATE TABLE products(
    pid INTEGER PRIMARY KEY AUTOINCREMENT,
    desc TEXT,
    image TEXT,
    imageAlt TEXT,
    status TEXT,
    price REAL,
    name TEXT
    )
    `)
} catch (error) {
    console.log('Table already exists, skipping creation.');
}

function getAllProducts() {
    const products = db.prepare('SELECT * FROM products').all();
    return products;
}

function addProduct(name, desc, image, imageAlt, status, price) {
    const stmt = db.prepare('INSERT INTO products (name, desc, image, imageAlt, status, price) VALUES (?, ?, ?, ?, ?, ?)');
    const info = stmt.run(name, desc, image, imageAlt, status, price);
    return info.lastInsertRowid;
}

function deleteProduct(pid) {
    const stmt = db.prepare('DELETE FROM products WHERE pid = ?');
    const info = stmt.run(pid);
    return info.changes;
}

module.exports = {db,getAllProducts,addProduct,deleteProduct};

