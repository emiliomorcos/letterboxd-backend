import express from "express";
import cors from "cors";
import authRouter from "./routers/auth.js";
import favoriteRouter from "./routers/favorite_movies.js";
// import reviewsRouter from "./routers/reviews.js";
// import friendRouter from "./routers/user_friendships.js";
// import watchlistRouter from "./routers/watchlist.js";

const PORT = 3000;
const app = express();

app.use(express.json());

const opcionesCORS = {
	origin: "*",
	methods: ["GET", "POST", "PUT", "DELETE"],
};

// Adds headers: Access-Control-Allow-Origin: *
app.use(cors(opcionesCORS));

app.use("/auth", authRouter);

app.use("/favorites", favoriteRouter);

// app.use("/reviews", reviewsRouter);

// app.use("/friends", friendRouter);

// app.use("/watchlist", watchlistRouter);

app.listen(PORT, () => {
	console.log("Server is running on port " + PORT);
});
