import express from "express";
import {
  getShifts,
  getShift,
  createShift,
  updateShift,
  deleteShift,
} from "../../controllers/master table controller/shift-controller.js";

const router = express.Router();

router.route("/").get(getShifts).post(createShift);

router.route("/:id").get(getShift).patch(updateShift).delete(deleteShift);

export default router;
