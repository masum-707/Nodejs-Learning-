import http from "node:http";
import Router from "../router/router.js";

function sendResponse(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

const router = new Router();

// Temporary route handlers
function getAllMachines(req, res) {
  sendResponse(res, 200, {
    success: true,
    message: "Machines retrieved successfully",
  });
}

function createMachine(req, res) {
  sendResponse(res, 201, {
    success: true,
    message: "Machine created successfully",
  });
}
function getMachineById(req, res) {
  const machineId = req.params.id;

  sendResponse(res, 200, {
    success: true,
    machineId,
  });
}

function getWorkOrderById(req, res) {
  const machineId = req.params.machineId;
  const workOrderId = req.params.workOrderId;

  sendResponse(res, 200, {
    success: true,
    machineId,
    workOrderId,
  });
}

// Register routes
router.get("/api/machines/:id", getMachineById);

router.get(
  "/api/machines/:machineId/work-orders/:workOrderId",
  getWorkOrderById,
);

router.get("/api/machines", getAllMachines);

router.post("/api/machines", createMachine);

const server = http.createServer(async (req, res) => {
  try {
    router.handle(req, res);
  } catch (err) {
    console.error("something went wrong:", err.message);

    sendResponse(res, 500, {
      success: false,
      message: "server internal error",
    });
  }
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
