function errorHandler(err, req, res) {
  console.error("Application error:", err);

  if (res.writableEnded) {
    return;
  }

  res.statusCode = 500;
  res.setHeader("Content-Type", "application/json");

  res.end(
    JSON.stringify({
      success: false,
      message: "Internal server error",
    }),
  );
}

export default errorHandler;
