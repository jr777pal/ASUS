const connection = require('../db');

function bookService(data, callback) {
  const { laptop, name, number, description, email } = data;
  const sql = `
    INSERT INTO service_bookings (laptop, customer_name, customer_number, description, email)
    VALUES (?, ?, ?, ?, ?)
  `;
  connection.query(sql, [laptop, name, number, description, email], callback);
}

module.exports = bookService;