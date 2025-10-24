import express from "express";
import {
  getAllFormSubmissions,
  addFormSubmission,
  getFormSubmissionById,
  updateFormSubmission,
  deleteFormSubmission,
} from "../../controllers/form-builder/form-submission-controller.js";

const router = express.Router();

router.route("/").get(getAllFormSubmissions).post(addFormSubmission);

router
  .route("/:id")
  .get(getFormSubmissionById)
  .patch(updateFormSubmission)
  .delete(deleteFormSubmission);

export default router;
