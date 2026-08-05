import { Router } from "express";

const router = Router();

router.get("/");

router.post("/");

// AGREGAR GET DE RESEÑAS DE TODOS TUS FOLLOWS

// id del usuario que ya no quieres que sea tu amigo
router.delete("/:id");

export default router;
