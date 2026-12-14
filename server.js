import config from "./server/config/config.js";
import app from "./server/express.js";
import router from "./server/assets-router.js";
import mongoose from "mongoose";
import express from "express";
import path from "path";

mongoose.Promise = global.Promise;
mongoose
  .connect(config.mongoUri)
  .then(() => console.log("Connected to the database!"));
mongoose.connection.on("error", () => {
  throw new Error(`unable to connect to database: ${config.mongoUri}`);
});

app.use("/src", router);

// Assignment 4: serve the built React app (client/dist) from Express
const CURRENT_WORKING_DIR = process.cwd();
app.use(
  express.static(path.join(CURRENT_WORKING_DIR, "client/dist"), { maxAge: "7d" })
);

// Any other route goes to index.html so React Router can handle it
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(CURRENT_WORKING_DIR, "client/dist/index.html"));
});

app.listen(config.port, (err) => {
  if (err) console.log(err);
  console.info("Server started on port %s.", config.port);
});

export default app;
