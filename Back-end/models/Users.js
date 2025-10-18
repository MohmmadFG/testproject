import { DataTypes } from "sequelize";

export default function Users(sequelize) {
  return sequelize.define(
    "Users",
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          len: [5, 20],
          notEmpty: true,
        },
      },
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
          notEmpty: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
          len: [10, 30],
          notEmpty: true,
        },
      },
      role: DataTypes.STRING,
    },
    {
      tableName: "users",
      indexes: [
        {
          unique: true,
          fields: ["username", "email"],
        },
      ],
    }
  );
}
