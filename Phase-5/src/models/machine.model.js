import pool from "../config/db.js";

class Machine {
  static async findAll() {
    const sql = "select * from machines";
    const [rows] = await pool.execute(sql);
    return rows;
  }
  static async findById(id) {
    const sql = "select * from machines where id=?";
    const [rows] = await pool.execute(sql, [id]);
    return rows[0] || null;
  }

  static async create(machine) {
    const { name, type, status } = machine;
    const sql = "insert into machines (name,type,status) values (?,?,?) ";
    const [result] = await pool.execute(sql, [name, type, status]);
    return result.insertId;
  }
}
export default Machine;
