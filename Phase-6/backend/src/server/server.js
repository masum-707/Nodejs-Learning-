import http from "node:http";
import Router from "../router/router.js";
import machineController from "../controllers/machine.controller.js";

function sendResponse(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

const router = new Router();

// Register routes
router.get("/api/machines/:id", machineController.getMachineById);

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
