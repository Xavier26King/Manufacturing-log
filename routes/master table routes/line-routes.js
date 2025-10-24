import express from "express";
import {
  getAllLines,
  addLine,
  getLine,
  updateLine,
  deleteLine,
} from "../../controllers/master table controller/line-controller.js";

const router = express.Router();

router.route("/").get(getAllLines).post(addLine);

router.route("/:id").get(getLine).patch(updateLine).delete(deleteLine);

export default router;
