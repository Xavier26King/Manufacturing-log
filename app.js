import express from "express";
import helmet from "helmet";
import "express-async-errors";
import compression from "compression";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config(); // to access environment variables

import errorHandler from "./middlewares/error-middlewares.js"; // error handler middleware
import connectDB from "./config/db.js"; // database connection
import AppError from "./utils/AppError.js";

import swaggerApp from "./config/swagger.js";

// import all the routers for the apis created....
import productRouter from "././routes/master table routes/product-routes.js"; // product routes
import processRouter from "././routes/master table routes/process-routes.js"; // process routes
import rawMaterialRouter from "././routes/master table routes/raw-material-routes.js"; // raw material routes
import paraRouter from "././routes/master table routes/parameter-routes.js"; // master parameters table routes
import rwParRouter from "./routes/master-mapping-routes/rm-parameters-routes.js"; // Raw Material Parameters Mapping table routes
import prParRouter from "./routes/master-mapping-routes/pr-parameters-routes.js"; // Process Parameters Mapping table routes
import productMappingRouter from "./routes/master-mapping-routes/product-map-routes.js"; // Master Mapping table routes
import authRoutes from "././routes/master table routes/auth-routes.js"; // authentication routes
import departmentRoutes from "././routes/master table routes/department-routes.js"; // department routes
import formDesignRouter from "./routes/form-builder/form-design-routes.js"; // form design routes
import formFieldRouter from "./routes/form-builder/form-field-routes.js"; // form field routes
import formSubmissionRouter from "./routes/form-builder/form-submission-routes.js"; // form submission routes
import formSequenceRouter from "./routes/form-builder/form-sequence-routes.js"; // form sequence routes
import areaRouter from "././routes/master table routes/area-routes.js"; // area routes
import lineRouter from "././routes/master table routes/line-routes.js"; // line routes
import equipmentRouter from "././routes/master table routes/equipment-routes.js"; // equipment routes
import categoryRouter from "././routes/master table routes/category-routes.js"; // category routes
import locationRouter from "././routes/master table routes/location-routes.js"; // location routes
import rolesRouter from "././routes/master table routes/roles-routes.js"; // roles routes
import userRouter from "././routes/master table routes/user-routes.js"; // user routes
import manufacturingRouter from "././routes/master table routes/manufacturing-unit-routes.js"; // manufacturing unit routes
import shiftRouter from "././routes/master table routes/shift-routes.js"; // shift routes
import manpowerRouter from "././routes/master table routes/manpower-routes.js"; // manpower routes
import statusRouter from "././routes/master table routes/status-routes.js"; // status routes
import testErrorRoutes from "././routes/master table routes/testErrorRoutes.js"; // test error routes
import areaMachineRouter from "./routes/master-mapping-routes/area-machine-routes.js"; // area machine routes
import machineProcessRouter from "./routes/master-mapping-routes/machine-process-routes.js"; // machine process routes
import processMachineRouter from "./routes/master-mapping-routes/process-machine-routes.js"; //
import processWorkerRouter from "./routes/master-mapping-routes/process-worker-routes.js";
import workerProcessRouter from "./routes/master-mapping-routes/worker-process-routes.js";
import permissionRouteMappingRouter from "./routes/master table routes/permissionRouteMappingRoutes.js";
import apiDocsRoutes from "./routes/api-docs-routes.js";
import batchRouter from "./routes/transaction table routes/batch-routes.js"; // batch routes
import batchProcessWorkerRouter from "./routes/transaction table routes/batch-process-worker-routes.js"; // batch process worker routes

// Create express app
const app = express();

// Port number
const PORT = process.env.PORT || 4000;

//middlewares....
app.use(helmet());
app.use(cors());
app.use(compression());
app.use(express.json()); // to parse incoming request with JSON payloads

// Master Tables routes
app.use("/api/products", productRouter);
app.use("/api/status", statusRouter);
app.use("/api/processes", processRouter);
app.use("/api/raw-materials", rawMaterialRouter);
app.use("/api/parameters", paraRouter);
app.use("/api/departments", departmentRoutes);
app.use("/api/areas", areaRouter);
app.use("/api/lines", lineRouter);
app.use("/api/equipments", equipmentRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/locations", locationRouter);
app.use("/api/roles", rolesRouter);
app.use("/api/users", userRouter);
app.use("/api/manufacturing-units", manufacturingRouter);
app.use("/api/shifts", shiftRouter);
app.use("/api/manpowers", manpowerRouter);
app.use("/api/permission-route-mappings", permissionRouteMappingRouter);

// Authentication routes
app.use("/api/auth", authRoutes);

// Test Error routes
app.use("/api/test-errors", testErrorRoutes);

// Form Builder routes
app.use("/api/form-designs", formDesignRouter); // form design routes
app.use("/api/form-fields", formFieldRouter); // form field routes
app.use("/api/form-sequences", formSequenceRouter); // form sequence routes
app.use("/api/form-submissions", formSubmissionRouter); // form submission routes

// All master mapping routes
app.use("/api/product-mappings", productMappingRouter); // master mapping routes
app.use("/api/rm-parameters", rwParRouter); // Raw Material Parameters Mapping table routes
app.use("/api/pr-parameters", prParRouter); // Process Parameters Mapping table routes
app.use("/api/area-machines", areaMachineRouter); // Area Machines Mapping table routes
app.use("/api/machine-processes", machineProcessRouter); // Machine Process Mapping table routes
app.use("/api/process-machines", processMachineRouter); // Process Machine Mapping table routes
app.use("/api/process-workers", processWorkerRouter); // Process Worker Mapping table routes
app.use("/api/worker-processes", workerProcessRouter); // Worker Process Mapping table routes

// All transaction table routes
app.use("/api/batches", batchRouter); // batch routes
app.use("/api/batch-process-workers", batchProcessWorkerRouter); // batch process worker routes

app.use("/api-docs", apiDocsRoutes); // Api Documentation Routes

app.use(swaggerApp); //

// Handle unhandled routes
app.all("*", (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

app.use(errorHandler); // error handler middleware

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, console.log(`Server running on port ${PORT}`));
  } catch (error) {
    console.log(error.message);
  }
}; // start function to connect to database and start the server

start();

// Uncaught Exception Handler
process.on("uncaughtException", (err) => {
  console.error("Uncaught Exception! 💥 Shutting down...");
  console.error(err);
  server.close(() => process.exit(1));
});

// Unhandled Rejection Handler
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection! 💥 Shutting down...");
  console.error(reason);
  server.close(() => process.exit(1));
});

// Signal Handler
process.on("SIGTERM", () => {
  console.log("👋 SIGTERM RECEIVED. Shutting down gracefully...");
  server.close(() => {
    console.log("💥 Process terminated!");
  });
});
