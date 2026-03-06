import { Router } from "express";
import { CarController } from "../controller/car.controller";

const carRouter = Router();

carRouter.get("/all", CarController.GET_CARS);
carRouter.post("/create", CarController.CREATE_CAR);

carRouter
  .route("/:id")
  .get(CarController.GET_CARS)
  .put(CarController.UPDATE_CAR)
  .delete(CarController.DELETE_CAR);

export default carRouter;
