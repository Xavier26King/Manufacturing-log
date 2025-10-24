import express from "express";
import {
  getAllParameters,
  addParameter,
  getParameter,
  updateParameter,
  deleteParameter,
} from "../../controllers/master table controller/parameter-controller.js";

const router = express.Router();

router.route("/").get(getAllParameters).post(addParameter);

router
  .route("/:id")
  .get(getParameter)
  .patch(updateParameter)
  .delete(deleteParameter);

export default router;
