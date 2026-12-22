import sendResponse from "../shared/responseService.js";

function bodyParser(req, res, next) {
  const contentType = req.headers["content-type"] || "";
  const mediaType = contentType.split(";")[0].trim().toLowerCase();

  if (mediaType !== "application/json") {
    return sendResponse(res, 415, {
      success: false,
      message: "Unsupported content type. Expected application/json",
    });
  }

  let body = "";
  let bodySize = 0;
  const MAX_BODY_SIZE = 1024 * 1024;
  let rejected = false;

  req.on("data", (chunk) => {
    if (rejected) return;

    bodySize += chunk.length;

    if (bodySize > MAX_BODY_SIZE) {
      rejected = true;

      return sendResponse(res, 413, {
        success: false,
        message: "Request body too large",
      });
    }

    body += chunk.toString();
  });

  req.on("end", () => {
    if (rejected) return;

    try {
      req.body = body ? JSON.parse(body) : {};
      return next();
    } catch (err) {
      return sendResponse(res, 400, {
        success: false,
        message: "Invalid JSON body",
      });
    }
  });
}

export default bodyParser;
