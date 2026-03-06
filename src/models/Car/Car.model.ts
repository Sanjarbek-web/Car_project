import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../../lib/db.service";

interface CarAttributes {
  id: number;
  carname: string;
  car_price: number;
  car_transmission_type: "manual" | "automatik";
  category_id: number;
}

interface CarCreationAttributes extends Optional<CarAttributes, "id"> {}

class CarModel extends Model<CarAttributes, CarCreationAttributes>
  implements CarAttributes {
  public id!: number;
  public carname!: string;
  public car_price!: number;
  public car_transmission_type!: "manual" | "automatik";
  public category_id!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

CarModel.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    carname: { type: DataTypes.STRING, allowNull: false },
    car_price: { type: DataTypes.INTEGER, defaultValue: 0 },
    car_transmission_type: {
      type: DataTypes.ENUM("manual", "automatik"),
      allowNull: false,
    },
    category_id: { type: DataTypes.INTEGER, allowNull: false },
  },
  {
    sequelize,
    tableName: "cars",
    timestamps: true,
  }
);

export default CarModel;
