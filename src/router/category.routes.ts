import { Router } from "express";
import { CategoryController } from "../controller/category.controller";

const categoryRouter = Router();

categoryRouter.get("/all", CategoryController.GET_CATEGORIES);
categoryRouter.post("/create", CategoryController.CREATE_CATEGORY);

categoryRouter
  .route("/:id")
  .get(CategoryController.GET_CATEGORIES)
  .put(CategoryController.UPDATE_CATEGORY)
  .delete(CategoryController.DELETE_CATEGORY);

export default categoryRouter;
