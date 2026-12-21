import Machine from "../models/machine.model.js";

function sendResponse(res, statusCode, data) {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(data));
}

async function getMachineById(req, res) {
  try {
    const machineId = Number(req.params.id);
    if (!Number.isInteger(machineId) || machineId <= 0) {
      return sendResponse(res, 400, {
        success: false,
        message: "Invalid machine ID",
      });
    }
    const data = await Machine.findById(machineId);

    if (!data) {
      return sendResponse(res, 404, {
        success: false,
        message: "Machine not found",
      });
    }

    return sendResponse(res, 200, {
      success: true,
      data,
    });
  } catch (err) {
    console.error("Database error:", err.message);

    return sendResponse(res, 500, {
      success: false,
      message: "Internal server error",
    });
  }
}

export default { getMachineById };
