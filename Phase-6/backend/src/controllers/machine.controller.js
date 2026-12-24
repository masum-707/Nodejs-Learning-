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
  try {
    const data = await Machine.createMachine(req.body);
    // console.log("database operation success", data);
    return sendResponse(res, 201, {
      success: true,
      message: "Machine successfully created",
      data,
    });
  } catch (err) {
    console.log(err);
    if (err.code === "ER_DUP_ENTRY") {
      return sendResponse(res, 409, {
        success: false,
        message: `Machine with code '${req.body.code.trim()}' already exists`,
      });
    }
    throw err;
  }
}

async function updateMachine(req, res) {
  const machineId = Number(req.params.id);

  if (!Number.isInteger(machineId) || machineId <= 0) {
    return sendResponse(res, 400, {
      success: false,
      message: "Invalid machine ID",
    });
  }

  try {
    const updateInfo = await Machine.updateMachineInfo(machineId, req.body);
    console.log("updated info", updateInfo);
    return sendResponse(res, 200, {
      success: true,
      message:
        updateInfo.changedRows === 0
          ? "Machine already has the requested information"
          : "Machine updated successfully",
    });
  } catch (err) {
    if (err.code === "ER_DUP_ENTRY") {
      return sendResponse(res, 409, {
        success: false,
        message: "Machine with this code already exists",
      });
    }

    throw err;
  }
}

async function deleteMachine(req, res) {
  const machineId = Number(req.params.id);

  if (!Number.isInteger(machineId) || machineId <= 0) {
    return sendResponse(res, 400, {
      success: false,
      message: "Invalid machine ID",
    });
  }

  try {
    const deleteInfo = await Machine.deleteMachineById(machineId);
    console.log("delete info", deleteInfo);
    if (deleteInfo === null) {
      return sendResponse(res, 404, {
        success: false,
        message: "Machine doesn't exist",
      });
    }
    if (deleteInfo?.success === false) {
      return sendResponse(res, 409, deleteInfo);
    }
    return sendResponse(res, 200, {
      success: true,
      message: "Machine successfully deleted",
    });
  } catch (err) {
    console.log("deleted error", err);
    throw err;
  }
}
export default {
  getMachineById,
  getAllMachines,
  createMachine,
  updateMachine,
  deleteMachine,
};
