import { DataTypes } from "sequelize";

export default function Variation(sequelize) {
  const Variation = sequelize.define(
    "Variation",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      id_product: {
        type: DataTypes.INTEGER,
        references: {
          model: "products",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      color: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      size: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      imageurl: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      price: {
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
          notEmpty: true,
        },
      },
      stock: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
    },
    {
      tableName: "variations",
      indexes: [
        {
          unique: true,
          fields: ["color", "size"],
        },
      ],
    }
  );

  Variation.associate = (models) => {
    Variation.belongsTo(models.Product, {
      as: "product",
      foreignKey: "id_product",
    });
  };

  return Variation;
}
