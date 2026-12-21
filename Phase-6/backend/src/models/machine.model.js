import pool from "../config/db_config.js";

async function findById(id) {
  const sql = "SELECT * FROM machines WHERE id = ? AND deleted_at IS NULL";
  const [rows] = await pool.execute(sql, [id]);

  return rows[0] ?? null;
}

export default { findById };
