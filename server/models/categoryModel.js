const db = require("../config/db");

const getAllCategoriesFromDB = () => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT * FROM categories ORDER BY name ASC`,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

const createCategoryInDB = ({ name }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO categories (name) VALUES (?)`,
      [name],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const deleteCategoryFromDB = (id) => {
  return new Promise((resolve, reject) => {
    db.run(`DELETE FROM categories WHERE id = ?`, [id], function (err) {
      if (err) reject(err);
      else resolve({ deleted: this.changes > 0 });
    });
  });
};

module.exports = {
  getAllCategoriesFromDB,
  createCategoryInDB,
  deleteCategoryFromDB,
};