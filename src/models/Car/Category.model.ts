import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../lib/db.service";

interface CategoryAttributes {
  id: number;
  category_name: string;
}

interface CategoryCreationAttributes extends Optional<CategoryAttributes, "id"> {}

class CategoryModel extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes {
  public id!: number;
  public category_name!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CategoryModel.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    category_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    tableName: "categories",
    timestamps: true,
  }
);

export default CategoryModel;
