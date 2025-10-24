import express from "express";
import {
  getManufacturingUnits,
  getManufacturingUnit,
  addManufacturingUnit,
  updateManufacturingUnit,
  deleteManufacturingUnit,
} from "../../controllers/master table controller/manufacturing-unit-controller.js";

const router = express.Router();

router.route("/").get(getManufacturingUnits).post(addManufacturingUnit);

router
  .route("/:id")
  .get(getManufacturingUnit)
  .patch(updateManufacturingUnit)
  .delete(deleteManufacturingUnit);

export default router;
