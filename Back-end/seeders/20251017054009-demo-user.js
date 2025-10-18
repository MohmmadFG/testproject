"use strict";

/**
 * @param {import('sequelize').QueryInterface} queryInterface
 * @param {import('sequelize')} Sequelize
 */

export async function up(queryInterface, Sequelize) {
  await queryInterface.bulkInsert(
    "users",
    [
      {
        username: "ahmmd",
        email: "aaaa@gmail.com",
        password: "1234567890",
        role: "admin",
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ],
    {}
  );
}

export async function down(queryInterface, Sequelize) {
  await queryInterface.bulkDelete("users", null, {});
}
