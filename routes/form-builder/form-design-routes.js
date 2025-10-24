import express from "express";
import {
  getAllFormDesigns,
  addFormDesign,
  getFormDesignById,
  updateFormDesign,
  deleteFormDesign,
} from "../../controllers/form-builder/form-design-controller.js";

const router = express.Router();

router.route("/").get(getAllFormDesigns).post(addFormDesign);

router
  .route("/:id")
  .get(getFormDesignById)
  .patch(updateFormDesign)
  .delete(deleteFormDesign);

export default router;
