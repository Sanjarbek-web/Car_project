import CarModel from "./Car/Car.model";
import CategoryModel from "./Car/Category.model";

CategoryModel.hasMany(CarModel, { foreignKey: "category_id" });
CarModel.belongsTo(CategoryModel, { foreignKey: "category_id" });

export { CarModel, CategoryModel };
