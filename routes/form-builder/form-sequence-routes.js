import express from "express";
import {
  getAllFormSequences,
  addFormSequence,
  getFormSequenceById,
  updateFormSequence,
  deleteFormSequence,
} from "../../controllers/form-builder/form-sequence-controller.js";

const router = express.Router();

router.route("/").get(getAllFormSequences).post(addFormSequence);

router
  .route("/:id")
  .get(getFormSequenceById)
  .patch(updateFormSequence)
  .delete(deleteFormSequence);

export default router;
