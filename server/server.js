require("dotenv").config();

// Refuse to start without configuration, or with a guessable token secret.
for (const name of ["MONGODB_URI", "JWT_SECRET_KEY"]) {
  if (!process.env[name]) {
    throw new Error(`${name} is not set. Copy .env.example to .env and fill it in.`);
  }
}
if (process.env.JWT_SECRET_KEY.length < 32) {
  throw new Error("JWT_SECRET_KEY must be at least 32 characters long.");
}

const express = require("express");
const app = express();
const cors = require("cors");
const authRoute = require("./router/auth-router.js");
const contactRoute = require("./router/contact-router.js");
const connectDb = require("./utils/db.js");
const errorMiddleware = require("./middlewares/error-middleware.js");
const busRoute = require("./router/bus-router.js");

const corsOptions = {
  origin: "http://localhost:5173",
  method: "GET, POST, PUT, DELETE, PATCH, HEAD",
  credentials: true,
};
// Number of reverse proxies in front of the server, so rate limits see the
// real client IP. Set TRUST_PROXY=0 when the server is exposed directly.
app.set("trust proxy", Number(process.env.TRUST_PROXY ?? 1));

app.use(cors(corsOptions));
app.use(express.json());

app.use("/api/auth", authRoute);
app.use("/api/form", contactRoute);
app.use("/api/bus", busRoute);

app.use(errorMiddleware);

const port = 5000;

connectDb().then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});
