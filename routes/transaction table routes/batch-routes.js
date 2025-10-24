import express from "express";
import {
  createBatch,
  getAllBatches,
  getBatchById,
  updateBatch,
  deleteBatch,
} from "../../controllers/transaction-table controller/batch-controller.js";

const router = express.Router();

router.route("/").get(getAllBatches).post(createBatch);

router.route("/:id").get(getBatchById).patch(updateBatch).delete(deleteBatch);

export default router;
