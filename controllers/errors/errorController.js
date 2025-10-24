import AppError from "../../utils/AppError.js";
import mongoose from "mongoose";

export default class ErrorController {
  static throwValidationError(message) {
    const error = new mongoose.Error.ValidationError();
    error.errors = { message: { message } };
    throw error;
  }

  static throwCastError(path, value) {
    const error = new mongoose.Error.CastError("ObjectId", value, path);
    throw error;
  }

  static throwDuplicateFieldError(field, value) {
    const error = new Error();
    error.code = 11000;
    error.keyValue = { [field]: value };
    throw error;
  }

  static throwInvalidTokenError() {
    const error = new Error("Invalid token");
    error.name = "JsonWebTokenError";
    throw error;
  }

  static throwTokenExpiredError() {
    const error = new Error("Token expired");
    error.name = "TokenExpiredError";
    throw error;
  }

  static throwResourceNotFoundError() {
    throw new AppError("Resource not found", 404);
  }

  static throwDatabaseConnectionError() {
    throw new AppError("Database connection refused", 503);
  }

  static throwNotFoundError(resource = "Resource") {
    throw new AppError(`${resource} not found`, 404);
  }

  static throwUnauthorizedError(message = "Unauthorized access") {
    throw new AppError(message, 401);
  }

  static throwForbiddenError(message = "Forbidden access") {
    throw new AppError(message, 403);
  }

  static throwBadRequestError(message = "Bad request") {
    throw new AppError(message, 400);
  }

  static throwCustomError(message, statusCode) {
    throw new AppError(message, statusCode);
  }
}
