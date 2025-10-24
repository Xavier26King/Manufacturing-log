import express from "express";
import {
  getManpowers,
  getManpower,
  addManpower,
  updateManpower,
  deleteManpower,
} from "../../controllers/master table controller/manpower-controller.js";

const router = express.Router();

router.route("/").get(getManpowers).post(addManpower);

router
  .route("/:id")
  .get(getManpower)
  .patch(updateManpower)
  .delete(deleteManpower);

export default router;
