import http from "node:http";
import router from "../routes/machine.routes.js";

const server = http.createServer(async (req, res) => {
  try {
    await router.handle(req, res);
  } catch (err) {
    console.error(err);

    res.writeHead(500, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        success: false,
        message: "Internal server error",
      }),
    );
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
