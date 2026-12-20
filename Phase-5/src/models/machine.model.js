import pool from "../config/db.js";

class Machine {
  static async findAll() {
    const sql = "select * from machines";
    const [rows] = await pool.execute(sql);
    return rows;
  }
  static async searchById(id) {
    const sql = "select * from machines where id=?";
    const [rows] = await pool.execute(sql, [id]);
    return rows;
  }
}
export default Machine;
