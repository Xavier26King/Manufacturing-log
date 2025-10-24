import express from "express";
import {
  getAllAreaMachines,
  addAreaMachine,
  getAreaMachine,
  updateAreaMachine,
  deleteAreaMachine,
} from "../../controllers/master-mapping controller/area-machine-controller.js";

const router = express.Router();

router.route("/").get(getAllAreaMachines).post(addAreaMachine);

router
  .route("/:id")
  .get(getAreaMachine)
  .patch(updateAreaMachine)
  .delete(deleteAreaMachine);

export default router;
