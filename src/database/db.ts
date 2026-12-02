
import "reflect-metadata";
import { DataSource } from "typeorm";
import dotenv from "dotenv";
import { User } from "../entities/User.js";
import { Post } from "../entities/Post.js";

dotenv.config();

// Validate required environment variables
const requiredEnv = (key: string): string => {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
};

export const AppDataSource = new DataSource({
  type: "postgres",
  host: requiredEnv("DB_HOST"),
  port: Number(process.env.DB_PORT || 5432),
  username: requiredEnv("DB_USERNAME"),
  password: requiredEnv("DB_PASSWORD"),
  database: requiredEnv("DB_NAME"),

  synchronize: true,
  logging: true,

  entities: [User, Post],
  migrations: ["src/migrations/**/*.ts"],
});
