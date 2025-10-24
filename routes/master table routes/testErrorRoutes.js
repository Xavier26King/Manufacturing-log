import express from "express";
import AppError from "../../utils/AppError.js";

const router = express.Router();

// Test route for triggering errors
router.get("/404", (req, res, next) => {
  next(new AppError("Test 404 error", 404));
});

router.get("/500", (req, res, next) => {
  next(new AppError("Test 500 error", 500));
});

router.get("/async-error", async (req, res, next) => {
  throw new Error("Test async error");
});

export default router;
