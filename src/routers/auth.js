import { Router } from "express";
import { signup, login, changePassword } from "../controllers/auth.js";
import { verificarToken } from "../middleware.js";

const router = Router();

router.post("/login", login);

router.post("/signup", signup);

router.put("/change_password", verificarToken, changePassword);
// password actual: password1234

// Cualquier cosa de la cuenta

export default router;
