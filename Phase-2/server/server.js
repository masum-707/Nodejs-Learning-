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
// console.log("filename", __filename, " file dirname", __dirname);

const _usersFilePath = path.join(__dirname, "..", "..", "data", "users.json");

let users = [];

try {
  const fileData = await fs.readFile(_usersFilePath, "utf-8");
  users = JSON.parse(fileData);
} catch (err) {
  console.log("No users");
  users = [];
}
console.log(users);
// const users = [
//   { id: 1, name: "Rahim" },
//   { id: 2, name: "Karim" },
// ];

// const server = http.createServer((req, res) => {
//   //   res.setHeader("Content-Type", "text/plain");
//   //   res.end("test server successfully created");
//   //   console.log(req.url);

//   //extract pathname & query parameter
//   const url = new URL(req.url, `http://${req.headers.host}`);
//   //   console.log(url);
//   const pathname = url.pathname;
//   const id = url.searchParams.get("id");
//   console.log(pathname, id);
//   //   console.log(req.method, req.url);
//   if (req.method === "GET" && pathname === "/api/users") {
//     sendResponse(res, 200, users);
//   } else {
//     sendResponse(res, 404, { message: "Not found" });
//   }
// });

//get and post combine
const server = http.createServer((req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const pathname = url.pathname;

    if (req.method === "GET" && pathname === "/api/users") {
      sendResponse(res, 200, users);
      return;
    }

    if (req.method === "POST" && pathname === "/api/users") {
      let body = "";

      req.on("data", (chunk) => {
        body += chunk.toString();
      });

      req.on("end", async () => {
        try {
          const newUser = JSON.parse(body);

          users.push(newUser);
          await fs.writeFile(
            _usersFilePath,
            JSON.stringify(users, null, 2),
            "utf-8",
          );

          sendResponse(res, 201, { message: "successfully created" });
        } catch (err) {
          console.error(err);
          sendResponse(res, 400, {
            message: "Invalid JSON or file write error",
          });
        }
      });
    }
  } catch (e) {
    sendResponse(res, 404, { message: "Failed operation" });
  }
});

server.listen(3000, () => {
  console.log("server running at http://localhost:3000");
});
