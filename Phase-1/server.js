import http from "node:http";

const server = http.createServer((req, res) => {
  //   res.statusCode = 200;
  //   console.log("Method:", req.method);
  //   console.log("URL:", req.url);
  //   res.setHeader("Content-Type", "text/html");
  //   res.write("<h1>Welcome to Node server</h1>");
  //   res.write("thanks for learning<br>");
  //   res.end("Hello from Node.js server!");
  // });

  if (req.method === "GET" && req.url === "/") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Welcome to my API");
  } else if (req.method === "GET" && req.url === "/about") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("This is the about page");
  } else if (req.method === "GET" && req.url === "/health") {
    res.statusCode = 200;
    res.setHeader("Content-Type", "application/json");

    res.end(
      JSON.stringify({
        status: "OK",
        message: "Server is running",
      }),
    );
  } else {
    res.statusCode = 404;
    res.setHeader("Content-Type", "application/json");

    res.end(
      JSON.stringify({
        message: "Route not found",
      }),
    );
  }
});

server.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
