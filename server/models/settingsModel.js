const db = require("../config/db");

const getOpeningHoursFromDB = () => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM settings LIMIT 1", [], (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
};

const updateOpeningHoursInDB = (openingTime, closingTime) => {
  return new Promise((resolve, reject) => {
    db.run(
      "UPDATE settings SET opening_time = ?, closing_time = ? WHERE id = 1",
      [openingTime, closingTime],
      function (err) {
        if (err) return reject(err);
        resolve();
      }
    );
  });
};

module.exports = {
  getOpeningHoursFromDB,
  updateOpeningHoursInDB,
};