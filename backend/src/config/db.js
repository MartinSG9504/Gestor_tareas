import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

if (!process.env.DB_HOST || !process.env.DB_USER || !process.env.DB_PASSWORD || !process.env.DB_NAME) { 
    console.error("Error: Faltan variables de entorno para la base de datos")
    ;
    process.exit(1);
}

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,  
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,   
  connectionLimit: 10,
  queueLimit: 0
});

(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("🟢 Conectado a MySQL");
    connection.release();
  } catch (error) {
    console.error("🔴 Error conectando a MySQL:", error.message);
  }
})();

export default pool;
