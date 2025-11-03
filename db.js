import mysql from "mysql2";

const db = mysql.createPool({
  host: "sql12.freesqldatabase.com",
  user: "sql12805873",
  password: "fy21Wvz5Uh",
  database: "sql12805873",
  waitForConnections: true,
  connectionLimit: 10,   // Keep up to 10 open connections
  queueLimit: 0,
});

db.getConnection((err, connection) => {
  if (err) {
    console.error("❌ MySQL pool connection failed:", err);
  } else {
    console.log("✅ MySQL connected successfully via pool!");
    connection.release();
  }
});

export default db;
