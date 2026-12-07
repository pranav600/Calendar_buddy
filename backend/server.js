
require("dotenv").config();

const express = require("express");
const session = require("express-session");
const MongoStoreModule = require("connect-mongo");
const passport = require("passport");
const cors = require("cors");
const mongoose = require("mongoose");

const authRoutes = require("./routes/auth");
const renderDashboard = require("./views/dashboard");
const { version } = require("./package.json");

require("./passport");

// Handle connect-mongo module exports
const MongoStore = MongoStoreModule.default || MongoStoreModule;

const app = express();

app.set("trust proxy", 1);

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// MongoDB Session Store
app.use(
  session({
    secret: process.env.COOKIE_KEY || "secret",
    resave: false,
    saveUninitialized: false,

    store: MongoStore.create({
      mongoUrl: process.env.MONGO_URI,
      collectionName: "sessions",
      ttl: 24 * 60 * 60,
    }),

    cookie: {
      maxAge: 24 * 60 * 60 * 1000,
      secure: true,
      sameSite: "none",
    },
  })
);

// Passport
app.use(passport.initialize());
app.use(passport.session());

// Routes
app.use("/auth", authRoutes);
app.use("/events", require("./routes/events"));
app.use("/user", require("./routes/user"));

// Dashboard
app.get("/", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  const environment =
    process.env.NODE_ENV === "development"
      ? "Development"
      : "Production";

  res.send(
    renderDashboard({
      dbConnected,
      version,
      environment,
    })
  );
});

// Health Check
app.get("/health", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.json({
    status: "Online",
    version,
    database: dbConnected ? "Connected" : "Disconnected",
    environment:
      process.env.NODE_ENV === "development"
        ? "Development"
        : "Production",
  });
});

// Start Server after MongoDB connection
const PORT = process.env.PORT || 5001;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
    process.exit(1);
  });
