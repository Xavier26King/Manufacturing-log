import express from "express";
import {
  addWorkerProcess,
  updateWorkerProcess,
  getWorkerProcess,
  deleteWorkerProcess,
  getAllWorkerProcesses,
} from "../../controllers/master-mapping controller/worker-process-controller.js";

const router = express.Router();

router.route("/").get(getAllWorkerProcesses).post(addWorkerProcess);

router
  .route("/:id")
  .get(getWorkerProcess)
  .patch(updateWorkerProcess)
  .delete(deleteWorkerProcess);

export default router;
