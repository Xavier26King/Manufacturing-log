import express from "express";
import {
  getAllMappings,
  createMapping,
  getMappingById,
  updateMapping,
  deleteMapping,
} from "../../controllers/transaction-table controller/batch-process-worker-controller.js";

const router = express.Router();

router.route("/").get(getAllMappings).post(createMapping);

router
  .route("/:id")
  .get(getMappingById)
  .patch(updateMapping)
  .delete(deleteMapping);

export default router;
