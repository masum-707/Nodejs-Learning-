import path from "node:path";
import mysql from "mysql2/promise";

process.loadEnvFile(path.join(import.meta.dirname, "../../.env"));

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT),
});
export default pool;
