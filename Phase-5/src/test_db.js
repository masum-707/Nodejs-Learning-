import pool from "./config/db.js";
import Machine from "./models/machine.model.js";

try {
  // const rows = await pool.query("SELECT 1 AS result");
  // console.log(rows[0]);
  // const email = "karim@example.com";
  // const sql = "SELECT * FROM users WHERE email = ?";
  // const [info] = await pool.execute(sql, [email]);
  // console.log("karim info", info);
  // const sql = "select * from machines where status=?";
  // const [machine] = await pool.execute(sql, ["active"]);
  // console.log(machine);
  // const machines = await Machine.findAll();
  // console.log("All machines:", machines);
  // const machine = await Machine.findById(4);
  // console.log("machine id-4 info", machine);

  //create new machine
  // const machineF = {
  //   name: "Machine-F",
  //   type: "router-2",
  //   status: "inactive",
  // };
  // const result = await Machine.create(machineF);
  // console.log("create id-", result);

  //update
  // const updatedField = { status: "inactive" };
  // const updateResult = await Machine.update(4, updatedField);
  // console.log("updated info", updateResult);
  const result = await Machine.findAllWithDepartment();
  console.log(result);
} catch (error) {
  console.error("Database connection failed:", error.message);
} finally {
  await pool.end();
}
