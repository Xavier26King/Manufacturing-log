import AppError from "../utils/AppError.js";

const errorHandler = (err, req, res, next) => {
  // Default error properties
  let statusCode = err.statusCode || 500;
  let message = err.message || "Something went wrong!";
  let status = `${statusCode}`.startsWith("4") ? "fail" : "error";

  // Handle Mongoose and other specific errors
  if (err.name === "ValidationError") {
    const errors = Object.values(err.errors).map((el) => el.message);
    message = `Invalid input data: ${errors.join(". ")}`;
    statusCode = 400;
  } else if (err.name === "CastError") {
    message = `Invalid ${err.path}: ${err.value}`;
    statusCode = 400;
  } else if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate field value for '${field}'. Please use another value!`;
    statusCode = 400;
  } else if (err.name === "JsonWebTokenError") {
    message = "Invalid token. Please log in again!";
    statusCode = 401;
  } else if (err.name === "TokenExpiredError") {
    message = "Your token has expired! Please log in again.";
    statusCode = 401;
  }

  // Development environment response
  if (process.env.NODE_ENV === "development") {
    console.error("Error:", err); // Log full error details
    return res.status(statusCode).json({
      status,
      message,
      error: err,
      stack: err.stack,
    });
  }

  // Production environment response
  res.status(statusCode).json({
    status,
    message,
  });
};

export default errorHandler;
