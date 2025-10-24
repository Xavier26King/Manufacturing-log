import express from "express";
import { login, logout, checkBlacklist } from "../../controllers/master table controller/auth-controller.js";

const router = express.Router();

router.post("/login", login);
router.post("/logout", checkBlacklist, logout);

export default router;
