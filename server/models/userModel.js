const db = require("../config/db");

const createUserInDB = ({ name, email, password }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO users (name, email, password, auth_provider) VALUES (?, ?, ?, ?)`,
      [name, email, password, "local"],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const createGoogleUserInDB = ({ name, email, googleId, avatar }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `INSERT INTO users (name, email, password, google_id, auth_provider, avatar)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [name, email, null, googleId, "google", avatar || null],
      function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID });
      }
    );
  });
};

const getUserByEmailFromDB = (email) => {
  return new Promise((resolve, reject) => {
    db.get(`SELECT * FROM users WHERE email = ?`, [email], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const getUserByGoogleIdFromDB = (googleId) => {
  return new Promise((resolve, reject) => {
    db.get(`SELECT * FROM users WHERE google_id = ?`, [googleId], (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

const updateUserGoogleInfo = ({ userId, googleId, avatar }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE users
       SET google_id = ?, auth_provider = 'google', avatar = ?
       WHERE id = ?`,
      [googleId, avatar || null, userId],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const getUserByIdFromDB = (id) => {
  return new Promise((resolve, reject) => {
    db.get(
      `SELECT id, name, email, role, auth_provider, avatar, phone, default_address, preferred_order_type, created_at
       FROM users WHERE id = ?`,
      [id],
      (err, row) => {
        if (err) reject(err);
        else resolve(row);
      }
    );
  });
};

const getAllUsersFromDB = () => {
  return new Promise((resolve, reject) => {
    db.all(
      `SELECT id, name, email, phone, house_no, post_code, default_address, email_consent, sms_consent, created_at
       FROM users
       ORDER BY id DESC`,
      [],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
};

const updateUserProfileInDB = ({ id, name, phone, defaultAddress, preferredOrderType }) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE users
       SET name = ?, phone = ?, default_address = ?, preferred_order_type = ?
       WHERE id = ?`,
      [name, phone, defaultAddress, preferredOrderType, id],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const updateUserContactInfoInDB = ({
  userId,
  phone,
  address,
  houseNo,
  postCode,
  emailConsent,
  smsConsent,
}) => {
  return new Promise((resolve, reject) => {
    db.run(
      `
      UPDATE users
      SET
        phone = ?,
        default_address = ?,
        house_no = ?,
        post_code = ?,
        email_consent = ?,
        sms_consent = ?
      WHERE id = ?
      `,
      [
        phone,
        address,
        houseNo,
        postCode,
        emailConsent ? 1 : 0,
        smsConsent ? 1 : 0,
        userId,
      ],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

const unsubscribeUserByEmailInDB = (email) => {
  return new Promise((resolve, reject) => {
    db.run(
      `UPDATE users 
       SET unsubscribed = 1, email_consent = 0 
       WHERE email = ?`,
      [email],
      function (err) {
        if (err) reject(err);
        else resolve({ updated: this.changes > 0 });
      }
    );
  });
};

module.exports = {
  createUserInDB,
  createGoogleUserInDB,
  getUserByEmailFromDB,
  getUserByGoogleIdFromDB,
  updateUserGoogleInfo,
  getUserByIdFromDB,
  updateUserProfileInDB,
  getAllUsersFromDB,
  updateUserContactInfoInDB,
  unsubscribeUserByEmailInDB,
  updateUserContactInfoInDB,
};