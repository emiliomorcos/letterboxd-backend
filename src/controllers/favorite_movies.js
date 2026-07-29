import db from "../database/tursoclient.js";

const getFavoriteMovies = async (req, res) => {
	const user_id = req.usuario.id;
	try {
		const result = await db.execute({
			sql: `SELECT * FROM favorite_movies WHERE user_id = ?`,
			args: [user_id],
		});

		return res.status(200).json(result.rows);
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al mostrar peliculas favoritas" });
	}
};

const addFavoriteMovie = async (req, res) => {
	const { movie_id } = req.body;
	const user_id = req.usuario.id;

	const created_at = Date.now();

	try {
		await db.execute({
			sql: `INSERT INTO favorite_movies (user_id, movie_id, created_at) VALUES (?, ?, ?)`,
			args: [user_id, movie_id, created_at],
		});

		return res
			.status(201)
			.json({ message: "Pelicula añadida exitosamente" });
	} catch (error) {
		return res.status(500).json({
			message: "Hubo un problema agregando pelicula a favoritas",
		});
	}
};

const delFavoriteMovie = async (req, res) => {
	const { id } = req.params;
	const user_id = req.usuario.id;

	try {
		await db.execute({
			sql: `DELETE FROM favorite_movies WHERE user_id = ? AND movie_id = ?`,
			args: [user_id, id],
		});

		return res
			.status(200)
			.json({ message: "Pelicula eliminada de favoritas exitosamente" });
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Hubo un error al eliminar peliculas favoritas" });
	}
};

export { getFavoriteMovies, addFavoriteMovie, delFavoriteMovie };
