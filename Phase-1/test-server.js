import http from "node:http";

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

const users = [
  { id: 1, name: "Rahim" },
  { id: 2, name: "Karim" },
];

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
  console.log(" test server running at http://localhost:3000");
});
