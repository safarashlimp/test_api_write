import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

export async function connectionDB() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`
    );
    console.log(`✅ Database '${process.env.DB_NAME}' ready`);

    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    // user table
    await db.query(
      `CREATE TABLE IF NOT EXISTS users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_id VARCHAR(50) NOT NULL,
            username VARCHAR(50) NOT NULL UNIQUE,
             full_name VARCHAR(100),
        email VARCHAR(100),
        phone VARCHAR(20),
        role VARCHAR(20) DEFAULT 'patient',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`
    );
    // profile table

    console.log("✅ Table users ready");
    return db;
  } catch (err) {
    console.error("Database connection failed:", err);
    throw err;
  }
}
