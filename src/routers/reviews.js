import { Router } from "express";
import {
	getUserReviews,
	getMovieReviews,
	addReview,
	delReview,
	updateReview,
} from "../controllers/reviews.js";
import { verificarToken } from "../middleware.js";

const router = Router();

// Reviews de un usuario
router.get("/user/:id", getUserReviews);

// Reviews de una película
router.get("/movie/:id", getMovieReviews);

router.post("/", verificarToken, addReview);

// ID del review, con token
router.put("/:id", verificarToken, updateReview);

// ID del review, con token
router.put("/delete/:id", verificarToken, delReview);

export default router;
