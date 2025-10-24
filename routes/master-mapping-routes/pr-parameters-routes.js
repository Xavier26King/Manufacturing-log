import express from "express";
import {
  getAllPrPars,
  addPrPar,
  getPrPar,
  updatePrPar,
  deletePrPar,
} from "../../controllers/master-mapping controller/process-parameter-controller.js";

const router = express.Router();

router.route("/").get(getAllPrPars).post(addPrPar);

router.route("/:id").get(getPrPar).patch(updatePrPar).delete(deletePrPar);

export default router;
