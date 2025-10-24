import express from "express";
import {
  getAllRawMaterials,
  addRawMaterial,
  getRawMaterial,
  updateRawMaterial,
  deleteRawMaterial,
} from "../../controllers/master table controller/raw-material-controller.js";

const router = express.Router();

router.route("/").get(getAllRawMaterials).post(addRawMaterial);

router
  .route("/:id")
  .get(getRawMaterial)
  .patch(updateRawMaterial)
  .delete(deleteRawMaterial);

export default router;
