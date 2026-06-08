import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root', // Sesuaikan jika user MySQL kamu bukan root
  password: '123456', // Kosongkan jika XAMPP/Laragon default, atau isi jika ada password
  database: 'db_sportaja',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

export default pool;