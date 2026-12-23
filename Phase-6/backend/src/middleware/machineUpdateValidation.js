import sendResponse from "../shared/responseService.js";

function machineUpdateValidation(req, res, next) {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return sendResponse(res, 400, {
        success: false,
        message: "A valid JSON object is required",
      });
    }

    const updatedFields = req.body;

    if (Object.keys(updatedFields).length === 0) {
      return sendResponse(res, 400, {
        success: false,
        message: "At least one field is required for update",
      });
    }

    const allowedFields = ["code", "name", "location"];

    for (const key of Object.keys(updatedFields)) {
      if (!allowedFields.includes(key)) {
        return sendResponse(res, 400, {
          success: false,
          message: `Invalid update field: ${key}`,
        });
      }
    }

    const { code, name, location } = updatedFields;

    if (
      Object.hasOwn(updatedFields, "code") &&
      (typeof code !== "string" || !code.trim())
    ) {
      return sendResponse(res, 400, {
        success: false,
        message: "Code must be a non-empty string",
      });
    }

    if (
      Object.hasOwn(updatedFields, "name") &&
      (typeof name !== "string" || !name.trim())
    ) {
      return sendResponse(res, 400, {
        success: false,
        message: "Name must be a non-empty string",
      });
    }

    if (
      Object.hasOwn(updatedFields, "location") &&
      location !== null &&
      typeof location !== "string"
    ) {
      return sendResponse(res, 400, {
        success: false,
        message: "Location must be a string or null",
      });
    }

    return next();
  } catch (err) {
    return next(err);
  }
}

export default machineUpdateValidation;
