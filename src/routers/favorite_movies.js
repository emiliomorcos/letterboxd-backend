import { Router } from "express";
import {
	addFavoriteMovie,
	getFavoriteMovies,
	delFavoriteMovie,
} from "../controllers/favorite_movies.js";
import { verificarToken } from "../middleware.js";

const router = Router();

router.get("/", verificarToken, getFavoriteMovies);

router.post("/", verificarToken, addFavoriteMovie);

router.delete("/:id", verificarToken, delFavoriteMovie);

export default router;
