import Machine from "../models/machine.model.js";
import sendResponse from "../shared/responseService.js";

async function getMachineById(req, res) {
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
}

async function getAllMachines(req, res) {
  const data = await Machine.machines();

  if (!data) {
    return sendResponse(res, 404, {
      success: false,
      message: "Machine not found",
    });
  }

  return sendResponse(res, 200, {
    success: true,
    total: data.length,
    data,
  });
}

async function createMachine(req, res) {
  const data = await Machine.machine();

  if (!data) {
    return sendResponse(res, 404, {
      success: false,
      message: "Machine not found",
    });
  }

  return sendResponse(res, 200, {
    success: true,
    total: data.length,
    data,
  });
}

export default { getMachineById, getAllMachines, createMachine };
