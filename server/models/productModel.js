const db = require("../config/db");

const getAllProductsFromDB = () => {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM products ORDER BY id DESC", [], (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
};

const getProductByIdFromDB = (id) => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const createProductInDB = ({ name, description, price, image, category }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO products (name, description, price, image, category, is_available)
       VALUES (?, ?, ?, ?, ?, 1)`,
      [name, description, price, image, category],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const updateProductInDB = ({ id, name, description, price, image, category }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE products
       SET name = ?, description = ?, price = ?, image = ?, category = ?
       WHERE id = ?`,
      [name, description, price, image, category, id],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const deleteProductFromDB = (id) => {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM products WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve({ deleted: this.changes > 0 });
    });
  });
};



module.exports = {
  getAllProductsFromDB,
  getProductByIdFromDB,
  createProductInDB,
  updateProductInDB,
  deleteProductFromDB,
  
};