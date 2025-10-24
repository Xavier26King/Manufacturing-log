import express from "express";
import {
  getAllAreas,
  addArea,
  getArea,
  updateArea,
  deleteArea,
} from "../../controllers/master table controller/area-controller.js";

const router = express.Router();

router.route("/").get(getAllAreas).post(addArea);

router.route("/:id").get(getArea).patch(updateArea).delete(deleteArea);

export default router;
