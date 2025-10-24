import express from "express";
import {
  getAllStatus,
  getStatus,
  addStatus,
  updateStatus,
  deleteStatus,
} from "../../controllers/master table controller/status-controller.js";

const router = express.Router();

router.route("/").get(getAllStatus).post(addStatus);

router.route("/:id").get(getStatus).patch(updateStatus).delete(deleteStatus);

export default router;
