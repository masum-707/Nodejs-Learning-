import pool from "../config/db_config.js";

async function findById(id) {
  // throw new Error("Testing database error");
  const sql = "SELECT * FROM machines WHERE id = ? AND deleted_at IS NULL";
  const [rows] = await pool.execute(sql, [id]);

  return rows[0] ?? null;
}
async function machines() {
  const sql = "select * from machines where deleted_at is null";
  const [rows] = await pool.execute(sql);
  return rows;
}

async function createMachine(machineInfo) {
  const { code, name, location = null } = machineInfo;
  const sql = "insert into machines (code,name,location) values(?,?,?)";
  const [row] = await pool.execute(sql, [code, name, location]);
  const machineId = row.insertId;
  const sql2 =
    "select id,code,name,location from machines where id=? and deleted_at is null";
  const [info] = await pool.execute(sql2, [machineId]);
  return info[0];
}
export default { findById, machines, createMachine };
