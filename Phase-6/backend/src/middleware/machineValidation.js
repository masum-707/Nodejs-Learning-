import sendResponse from "../shared/responseService.js";
function machineValidation(req, res, next) {
  try {
    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return sendResponse(res, 400, {
        success: false,
        message: "A valid JSON object is required",
      });
    }

    const { code, name } = req.body;

    if (
      typeof code !== "string" ||
      typeof name !== "string" ||
      !code.trim() ||
      !name.trim()
    ) {
      return sendResponse(res, 400, {
        success: false,
        message: "Code and name are required",
      });
    }

    return next();
  } catch (err) {
    return next(err);
  }
}
export default machineValidation;
