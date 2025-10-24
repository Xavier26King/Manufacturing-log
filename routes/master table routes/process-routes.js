import express from "express";
import {
  getAllProcesses,
  addProcess,
  getProcess,
  updateProcess,
  deleteProcess,
} from "../../controllers/master table controller/process-controller.js";

const router = express.Router();

router.route("/").get(getAllProcesses).post(addProcess);

router.route("/:id").get(getProcess).patch(updateProcess).delete(deleteProcess);

export default router;
