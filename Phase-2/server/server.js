import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

//json response
function sendResponse(res, statusCode, data) {
  res.statusCode = statusCode;

  res.setHeader("Content-Type", "application/json");

  res.end(JSON.stringify(data));
}

// const user = {
//   id: 1,
//   name: "abc",
//   role: "admin",
//   status: "active",
// };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const _usersFilePath = path.join(__dirname, "..", "..", "data", "users.json");

let users = [];

try {
  const fileData = await fs.readFile(_usersFilePath, "utf-8");
  users = JSON.parse(fileData);
} catch (err) {
  console.log("No users");
  users = [];
}

// const users = [
//   { id: 1, name: "Rahim" },
//   { id: 2, name: "Karim" },
// ];

const server = http.createServer((req, res) => {
  //   res.setHeader("Content-Type", "text/plain");
  //   res.end("test server successfully created");
  if (req.method === "GET" && req.url === "/api/users") {
    sendResponse(res, 200, users);
  } else {
    sendResponse(res, 404, { message: "Not found" });
  }
});

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
