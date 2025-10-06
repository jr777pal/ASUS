const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',      // or your DB host
  user: 'root',  // your MySQL username
  password: 'chiku@2004', // your MySQL password
  database: 'asus'
});

connection.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL as id', connection.threadId);
});

module.exports = connection;