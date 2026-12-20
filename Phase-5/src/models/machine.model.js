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

  static async update(id, updatedField) {
    const allowedFields = ["name", "type", "status"];
    const updates = [];
    const values = [];

    for (const key of allowedFields) {
      if (updatedField[key] !== undefined) {
        updates.push(`${key} = ?`);
        values.push(updatedField[key]);
      }
    }

    if (updates.length === 0) {
      return null;
    }

    values.push(id);
    const sql = `UPDATE machines SET ${updates.join(", ")} WHERE id = ?`;
    const [result] = await pool.execute(sql, values);

    return result;
  }
  static async findAllWithDepartment() {
    const sql =
      "select machines.id as machine_id, machines.name as machine_name,machines.type,machines.status,departments.name as department_name from machines left join departments on machines.department_id =departments.id";
    const [rows] = await pool.execute(sql);
    return rows;
  }
}
export default Machine;
