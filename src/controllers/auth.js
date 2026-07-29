import db from "../database/tursoclient.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const signup = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ message: "email y password necesarios" });
	}

	try {
		const password_hash = await bcrypt.hash(password, 10);

		await db.execute({
			sql: "INSERT INTO users(email, password_hash) VALUES(?, ?)",
			args: [email, password_hash],
		});

		return res
			.status(201)
			.json({ message: "Usuario registrado exitosamente" });
	} catch (error) {
		return res.status(500).json({ message: "error al registrar usuario " });
	}
};

const login = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ message: "mail y pass necesarios" });
	}

	try {
		let usuarioLoggeado = await db.execute({
			sql: `SELECT * FROM users WHERE email = ?`,
			args: [email],
		});

		usuarioLoggeado = usuarioLoggeado.rows[0];

		console.log("Usuario loggeado: ", usuarioLoggeado);

		if (!usuarioLoggeado) {
			return res.status(401).json({
				message: "Hubo un error, revisa bien tu correo y contraseña",
			});
		}
		const passwordComparada = await bcrypt.compare(
			password,
			usuarioLoggeado.password_hash,
		);

		if (!passwordComparada) {
			return res.status(401).json({
				message: "Contraseña incorrecta",
			});
		}

		const payload = {
			id: usuarioLoggeado.id,
			email: usuarioLoggeado.email,
		};

		const access_token = jwt.sign(payload, process.env.SECRET_KEY, {
			expiresIn: "2h",
		});

		return res.json({
			message: "Login exitoso",
			access_token,
		});
	} catch (error) {
		return res
			.status(500)
			.json({ message: "Error al iniciar sesión", error: error.message });
	}
};

const changePassword = async (req, res) => {
	const { password, newPassword } = req.body;

	const email = req.usuario.email;

	let usuarioLoggeado = await db.execute({
		sql: `SELECT * FROM users WHERE email = ?`,
		args: [email],
	});

	usuarioLoggeado = usuarioLoggeado.rows[0];

	let password_hash = usuarioLoggeado.password_hash;

	const passwordComparada = await bcrypt.compare(password, password_hash);

	if (!passwordComparada) {
		return res.status(401).json({
			message: "Contraseña incorrecta",
		});
	}

	if (password === newPassword) {
		return res.status(401).json({
			message: "No puedes usar la misma contraseña que la pasada",
		});
	}

	const new_password_hash = await bcrypt.hash(newPassword, 10);

	await db.execute({
		sql: `UPDATE users SET password_hash = ? WHERE email = ?`,
		args: [new_password_hash, email],
	});

	return res.status(200).json({ message: "Cambio de contraseña exitoso" });
};

export { signup, login, changePassword };
