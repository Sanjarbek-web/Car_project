import { Router } from "express";
import carRouter from "./car.routes";
import categoryRouter from "./category.routes";

const mainRouter:Router = Router();

mainRouter.use("/cars",carRouter);
mainRouter.use("/category",categoryRouter);

export default mainRouter;