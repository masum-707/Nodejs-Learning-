export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);

    this.statusCode = statusCode;
    this.name = this.constructor.name;
  }
}

export class ValidationError extends AppError {
  constructor(message) {
    super(message, 400);
  }
}

export class NotFoundError extends AppError {
  constructor(message) {
    super(message, 404);
  }
}

function getUser(userId) {
  if (!userId) {
    throw new ValidationError("User ID is required");
  }

  const user = null;

  if (!user) {
    throw new NotFoundError("User not found");
  }

  return user;
}

// try {
//   getUser(10);
// } catch (error) {
//   console.log("Error:", error.message);
//   console.log("Status:", error.statusCode);
//   console.log("Error name:", error.name);
// }
