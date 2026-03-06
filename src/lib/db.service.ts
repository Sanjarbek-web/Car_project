import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize({
  dialect: "postgres",
  database: process.env.DB_NAME as string,
  port: Number(process.env.DB_PORT),
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD as string,
  username: process.env.DB_USER,
  logging: false,
});

console.log(process.env.DB_PASSWORD);

export async function dbConnection(): Promise<void> {
  try {
    await sequelize.authenticate();
    require("../models"); 
    await sequelize.sync();
    console.log("DB successfully connected");
  } catch (error: any) {
    console.log(`DB connection error: ${error.message}`);
    throw new Error(`DB connection error: ${error.message}`);
  }
}

export { sequelize };
