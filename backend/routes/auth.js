import { Router } from "express";
const router = Router();
import auth from "../middlewares/auth.js";
import { register, login, getMe } from "../controllers/authController.js";

router.post("/register", register);
router.post("/login", login);
router.get("/me", auth, getMe);

export default router;
