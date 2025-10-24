import express from "express";
import {
  getAllProcessMachines,
  addProcessMachine,
  getProcessMachine,
  updateProcessMachine,
  deleteProcessMachine,
} from "../../controllers/master-mapping controller/process-machine-controller.js";

const router = express.Router();

router.route("/").get(getAllProcessMachines).post(addProcessMachine);

router
  .route("/:id")
  .get(getProcessMachine)
  .patch(updateProcessMachine)
  .delete(deleteProcessMachine);

export default router;
