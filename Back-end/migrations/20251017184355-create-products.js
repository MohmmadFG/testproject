"use strict";

/** @type {import('sequelize-cli').Migration} */
export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("products", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      name_product: {
        type: Sequelize.STRING,
        allowNull: false,
        unique: true,
      },
      description_product: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      category_product: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      discounts: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      discountType: {
        type: Sequelize.ENUM("percentage", "fixed"),
        allowNull: true,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("products");
  },
};
