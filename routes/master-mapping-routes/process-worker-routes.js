import express from "express";
import {
  addProcessWorker,
  updateProcessWorker,
  getProcessWorker,
  deleteProcessWorker,
  getAllProcessWorkers,
} from "../../controllers/master-mapping controller/process-worker-controller.js";

const router = express.Router();

router.route("/").get(getAllProcessWorkers).post(addProcessWorker);

router
  .route("/:id")
  .get(getProcessWorker)
  .patch(updateProcessWorker)
  .delete(deleteProcessWorker);

export default router;
