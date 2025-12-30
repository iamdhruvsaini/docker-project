const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const redis = require("redis");
const { RedisStore } = require("connect-redis");
const cors = require("cors");

const {
    MONGO_USER,
    MONGO_PASSWORD,
    MONGO_IP,
    MONGO_PORT,
    REDIS_URL,
    REDIS_PORT,
    SESSION_SECRET
} = require("./config/config");

const postRoutes = require("./routes/postRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();
const port = process.env.PORT || 3000;

/* ------------ REDIS ------------ */
const redisClient = redis.createClient({
    url: `redis://${REDIS_URL}:${REDIS_PORT}`
});

redisClient.connect()
    .then(() => console.log("Redis connected"))
    .catch(console.error);

/* ------------ MONGODB ------------ */
const mongoURL = `mongodb://${MONGO_USER}:${MONGO_PASSWORD}@${MONGO_IP}:${MONGO_PORT}/?authSource=admin`;

mongoose.connect(mongoURL)
    .then(() => console.log("MongoDB connected"))
    .catch(console.error);


app.use(cors({}));

app.enable("trust proxy");

/* ------------ SESSION ------------ */
app.use(
    session({
        store: new RedisStore({
            client: redisClient,
            prefix: "sess:"
        }),
        secret: SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            httpOnly: true,
            secure: false, // true in production
            maxAge: 300 * 1000
        }
    })
);

app.use(express.json());

app.get("/api/v1", (req, res) => {
    res.send("<h2>Welcome to the API</h2>");
    console.log("Yeah! It ran");
});

app.use("/api/v1/posts", postRoutes);
app.use("/api/v1/users", userRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
