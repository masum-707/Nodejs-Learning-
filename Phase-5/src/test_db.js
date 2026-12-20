import pool from "./config/db.js";

try {
  // const rows = await pool.query("SELECT 1 AS result");
  // console.log(rows[0]);
  // const email = "karim@example.com";
  // const sql = "SELECT * FROM users WHERE email = ?";
  // const [info] = await pool.execute(sql, [email]);
  // console.log("karim info", info);

  const sql = "select * from machines where status=?";
  const [machine] = await pool.execute(sql, ["active"]);
  console.log(machine);
} catch (error) {
  console.error("Database connection failed:", error.message);
} finally {
  await pool.end();
}
