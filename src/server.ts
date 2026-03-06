import dotenv from "dotenv";
import express, {Application} from "express";
import mainRouter from "./router/main.routes";
import { dbConnection } from "./lib/db.service";

dotenv.config();

dbConnection().catch(()=>process.exit(1));

const app: Application = express();

app.use(express.json());
app.use("/api",mainRouter);

const PORT:number = Number(process.env.PORT) || 3000;

app.listen(PORT,()=>console.log(`Server is running on ${PORT}-port`));
