import http from "node:http";
import pool from "../config/db_config.js";

function sendResponse(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (req.method === "GET" && pathname === "/api/db-check") {
      const [rows] = await pool.execute("SELECT 1 AS result");

      sendResponse(res, 200, {
        success: true,
        message: "Database connected successfully",
        data: rows[0],
      });
      return;
    }

    sendResponse(res, 404, {
      success: false,
      message: "Route not found",
    });
  } catch (err) {
    console.error("Database check failed:", err.message);

    sendResponse(res, 500, {
      success: false,
      message: "Database connection failed",
    });
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
