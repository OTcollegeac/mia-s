const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync('./db/mia.db');

try {
db.exec(`
    CREATE TABLE products(
    pid INTEGER PRIMARY KEY AUTOINCREMENT,
    desc TEXT,
    image TEXT,
    imageAlt TEXT,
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

function addProduct(name, desc, image, imageAlt, price) {
    const stmt = db.prepare('INSERT INTO products (name, desc, image, imageAlt, price) VALUES (?, ?, ?, ?, ?)');
    const info = stmt.run(name, desc, image, imageAlt, price);
    return info.lastInsertRowid;
}

module.exports = {db,getAllProducts,addProduct}

