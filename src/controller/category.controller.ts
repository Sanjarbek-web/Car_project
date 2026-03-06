import { Request, Response } from "express";
import { globalError, ClientError } from "shokhijakhon-error-handler";
import { CategoryModel, CarModel } from "../models";

export const CategoryController = {
  async CREATE_CATEGORY(req: Request, res: Response): Promise<Response> {
    try {
      const newCategory = req.body;
      const insertCategory = await CategoryModel.create(newCategory);
      return res.status(201).json({
        message: "Category successfully created!",
        status: 201,
        id: insertCategory.id,
      });
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async GET_CATEGORIES(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      if (id) {
        const checkId = await CategoryModel.findByPk(Number(id), {
          include: [CarModel],
        });
        if (!checkId) throw new ClientError("Category not found!", 404);
        return res.json(checkId);
      }

      const categories = await CategoryModel.findAll({
        include: [CarModel],
      });
      return res.json(categories);
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async UPDATE_CATEGORY(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const category = await CategoryModel.findByPk(Number(id));
      if (!category) throw new ClientError("Category not found!", 404);

      await category.update(req.body);
      return res.status(200).json({ message: "Category successfully updated!", status: 200 });
    } catch (error: any) {
      return globalError(error, res);
    }
  },

  async DELETE_CATEGORY(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const category = await CategoryModel.findByPk(Number(id));
      if (!category) throw new ClientError("Category not found!", 404);

      await category.destroy();
      return res.status(200).json({ message: "Category successfully deleted!", status: 200 });
    } catch (error: any) {
      return globalError(error, res);
    }
  },
};
