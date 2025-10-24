import express from "express";
import {
  getAllEquipments,
  addEquipment,
  getEquipment,
  updateEquipment,
  deleteEquipment,
} from "../../controllers/master table controller/equipment-controller.js";

const router = express.Router();

router.route("/").get(getAllEquipments).post(addEquipment);

router
  .route("/:id")
  .get(getEquipment)
  .patch(updateEquipment)
  .delete(deleteEquipment);

export default router;
