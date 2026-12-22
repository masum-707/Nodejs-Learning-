import sendResponse from "../shared/responseService.js";

function errorHandler(err, req, res) {
  console.error("Application error:", err);

  if (res.writableEnded) {
    return;
  }

  sendResponse(res, 500, {
    success: false,
    message: "Internal server error",
  });
}

export default errorHandler;
