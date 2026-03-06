import { Request, Response } from "express";
import { ClientError, globalError } from "shokhijakhon-error-handler";
import { CarModel, CategoryModel } from "../models";

export const CarController = {
  async CREATE_CAR(req: Request, res: Response): Promise<Response> {
    try {
      const newCar = req.body;
      const insertCar = await CarModel.create(newCar);
      return res.status(201).json({ message: "Car successfully created!", status: 201, id: insertCar.id });
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async GET_CARS(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      if (id) {
        const findCar = await CarModel.findByPk(Number(id), {
          attributes: { exclude: ["createdAt", "updatedAt"] },
          include: CategoryModel,
        });
        if (!findCar) throw new ClientError("Car not found!", 404);
        return res.json(findCar);
      }

      const cars = await CarModel.findAll({
        attributes: { exclude: ["createdAt", "updatedAt"] },
        include: CategoryModel,
      });
      return res.json(cars);
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async UPDATE_CAR(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const findCar = await CarModel.findByPk(Number(id), {
        attributes: { exclude: ["createdAt", "updatedAt"] },
      });
      if (!findCar) throw new ClientError("Car not found!", 404);

      const updateData = req.body;
      await findCar.update(updateData);

      return res.status(200).json({ message: "Car successfully updated!", status: 200 });
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async DELETE_CAR(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const findCar = await CarModel.findByPk(Number(id));
      if (!findCar) throw new ClientError("Car not found!", 404);

      await findCar.destroy();
      return res.status(200).json({ message: "Car successfully deleted!", status: 200 });
    } catch (error: any) {
      return globalError(error, res);
    }
  },
};
