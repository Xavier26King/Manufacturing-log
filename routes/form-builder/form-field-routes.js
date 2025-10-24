import express from "express";
import {
  getAllFormFields,
  addFormField,
  getFormFieldById,
  updateFormField,
  deleteFormField,
} from "../../controllers/form-builder/form-field-controller.js";

const router = express.Router();

router.route("/").get(getAllFormFields).post(addFormField);

router
  .route("/:id")
  .get(getFormFieldById)
  .patch(updateFormField)
  .delete(deleteFormField);

export default router;
