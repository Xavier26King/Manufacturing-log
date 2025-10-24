import express from "express";
import {
  getMappings,
  createMapping,
  getMapping,
  updateMapping,
  deleteMapping,
} from "../../controllers/master-mapping controller/product-map-controller.js";

const router = express.Router();

router.route("/").get(getMappings).post(createMapping);

router.route("/:id").get(getMapping).patch(updateMapping).delete(deleteMapping);

export default router;
