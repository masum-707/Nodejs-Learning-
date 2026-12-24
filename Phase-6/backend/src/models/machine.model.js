import pool from "../config/db_config.js";

async function findById(id) {
  // throw new Error("Testing database error");
  // const sql = "SELECT * FROM machines WHERE id = ? AND deleted_at IS NULL";
  const sql =
    "SELECT * FROM machines left join machine_details on machines.id = machine_details.machine_id where machines.id=? AND machines.deleted_at IS NULL";
  const [rows] = await pool.execute(sql, [id]);

  return rows[0] ?? null;
}
async function machines() {
  // const sql = "select * from machines where deleted_at is null";
  const sql =
    "select * from machines left join machine_details on machines.id = machine_details.machine_id where machines.deleted_at IS NULL";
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

async function updateMachineInfo(machineId, updatedFiled) {
  // const numberOfField = Object.keys(updatedFiled).length;
  const keys = [];
  const values = [];
  const allowedFields = ["code", "name", "location"];
  for (const [key, value] of Object.entries(updatedFiled)) {
    if (!allowedFields.includes(key))
      throw new Error(`Invalid update field: ${key}`);
    keys.push(`${key} = ?`);
    values.push(value);
  }
  const sql = `update machines set ${keys.join(",")} where id=? and deleted_at is null`;
  const [result] = await pool.execute(sql, [...values, machineId]);
  return result;
}

async function deleteMachineById(machineId) {
  const sqlExistingId =
    "select 1 from machines where id=? and deleted_at is null";
  const [valid] = await pool.execute(sqlExistingId, [machineId]);
  // console.log("valid info", valid);
  if (valid.length === 0) return null;

  const checkActiveOrder =
    "select 1 from work_orders where machine_id=? and status not in('completed','cancelled') and deleted_at is null limit 1";
  const [orders] = await pool.execute(checkActiveOrder, [machineId]);
  // console.log(orders);
  if (orders.length > 0) {
    return { success: false, message: "machine has active orders" };
  }
  const sql =
    "update machines set deleted_at=CURRENT_TIMESTAMP where id=? and deleted_at is null";
  const [row] = await pool.execute(sql, [machineId]);
  return row;
}
export default {
  findById,
  machines,
  createMachine,
  updateMachineInfo,
  deleteMachineById,
};
