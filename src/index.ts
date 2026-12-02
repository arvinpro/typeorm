import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import { AppDataSource } from "./database/db.js";


dotenv.config();

const app = express();

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Connect PostgreSQL database
    await AppDataSource.initialize();

    console.log("PostgreSQL connected successfully!");

    // Start Express server only after DB connection
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};



import  router  from "./routes/user.route.js";


app.use("/api/v1/users", router);

startServer();