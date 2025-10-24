import express from "express";
import {
  getAllMachineProcesses,
  addMachineProcess,
  getMachineProcess,
  updateMachineProcess,
  deleteMachineProcess,
} from "../../controllers/master-mapping controller/machine-process-controller.js";

const router = express.Router();

router.route("/").get(getAllMachineProcesses).post(addMachineProcess);

router
  .route("/:id")
  .get(getMachineProcess)
  .patch(updateMachineProcess)
  .delete(deleteMachineProcess);

export default router;
