import express from "express";
import {
  getAllRwPars,
  addRwPar,
  getRwPar,
  updateRwPar,
  deleteRwPar,
} from "../../controllers/master-mapping controller/rm-parameters-controller.js";

const router = express.Router();

router.route("/").get(getAllRwPars).post(addRwPar);

router.route("/:id").get(getRwPar).patch(updateRwPar).delete(deleteRwPar);

export default router;
