import { DataTypes } from "sequelize";

export default function Product(sequelize) {
  const Product = sequelize.define(
    "Product",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      name_product: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      description_product: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      category_product: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      discounts: {
        type: DataTypes.INTEGER,
        allowNull: true,
      },
      discountType: {
        type: DataTypes.ENUM("percentage", "fixed"),
        allowNull: true,
      },
    },
    {
      tableName: "products",
    }
  );

  Product.associate = (models) => {
    Product.hasMany(models.Variation, {
      as: "variation",
      foreignKey: "id_product",
    });
  };

  return Product;
}
