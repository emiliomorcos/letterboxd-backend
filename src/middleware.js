import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const verificarToken = (req, res, next) => {
	const authorizationToken = req.headers["authorization"];

	if (!authorizationToken) {
		return res.status(401).json({
			message: "Hubo un error, inténtanlo de nuevo 1",
		});
	}

	try {
		const token = authorizationToken.split(" ")[1];

		const usuarioJWT = jwt.verify(token, process.env.SECRET_KEY);

		req.usuario = usuarioJWT;

		next();
	} catch (error) {
		return res.status(401).json({
			message: "Hubo un error, inténtanlo de nuevo 2",
			error: error,
		});
	}
};

export { verificarToken };
