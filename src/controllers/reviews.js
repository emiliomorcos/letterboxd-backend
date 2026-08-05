import db from "../database/tursoclient.js";

const getUserReviews = async (req, res) => {
	const user_id = req.params.id;

	try {
		const result = await db.execute({
			sql: `SELECT * FROM reviews WHERE user_id = ? AND deleted = false`,
			args: [user_id],
		});

		return res.status(200).json(result.rows);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al mostrar reseñas de usuario" });
	}
};

const getMovieReviews = async (req, res) => {
	const movie_id = req.params.id;

	try {
		const result = await db.execute({
			sql: `SELECT * FROM reviews WHERE movie_id = ? AND deleted = false`,
			args: [movie_id],
		});

		return res.status(200).json(result.rows);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al mostrar reseñas de pelicula" });
	}
};

const addReview = async (req, res) => {
	const user_id = req.usuario.id;
	const { movie_id, rating, comment, spoiler } = req.body;

	const created_at = Date.now();

	if (!movie_id || !rating || !comment || spoiler === undefined) {
		return res
			.status(400)
			.json({ message: "Todos los campos son obligatorios" });
	}

	try {
		await db.execute({
			sql: `INSERT INTO reviews (user_id, movie_id, rating, comment, spoiler, created_at, deleted) VALUES (?, ?, ?, ?, ?, ?, false)`,
			args: [user_id, movie_id, rating, comment, spoiler, created_at],
		});

		return res.status(200).json({ message: "Reseña agregada con éxito!" });
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al crear reseñas de usuario" });
	}
};

const updateReview = async (req, res) => {
	let { rating, comment, spoiler } = req.body;
	const { id } = req.params;
	const user_id = req.usuario.id;

	try {
		await db.execute({
			sql: `UPDATE reviews SET rating = ?, comment = ?, spoiler = ? WHERE id = ? AND user_id = ?`,
			args: [rating, comment, spoiler, id, user_id],
		});

		return res.status(201).json({ message: "Reseña actualizada" });
	} catch (error) {
		return res
			.status(500)
			.json({ message: `Error al actualiar review: ${error.message}` });
	}
};

const delReview = async (req, res) => {
	const { id } = req.params;
	const user_id = req.usuario.id;

	try {
		await db.execute({
			sql: `UPDATE reviews SET deleted = true WHERE id = ? AND user_id = ?`,
			args: [id, user_id],
		});

		return res
			.status(200)
			.json({ message: "Reseña eliminada exitosamente" });
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al eliminar reseña" });
	}
};

export { getUserReviews, getMovieReviews, addReview, updateReview, delReview };
