import { where, Op } from "sequelize";
import db from "../models/index.js";
import { error } from "console";

export const SearchByPriceRang = async (req, res) => {
  try {
    const { start, end } = req.query;
    const productsInRange = await db.Variation.findAll({
      where: {
        price: {
          [Op.between]: [start, end],
        },
      },
    });

    if (productsInRange.length < 1) {
      res.send("No products available in this price range");
    }
    res.send(productsInRange);
  } catch (err) {
    throw error(err);
  }
};
export const SearchByCategory = async (req, res) => {
  try {
    const { category } = req.query;

    const productsIncategory = await db.Product.findAll({
      where: {
        category_product: category,
      },
    });

    if (productsIncategory.length < 1) {
      res.send("No products available in this  category");
    }
    res.send(productsIncategory);
  } catch (err) {
    throw error(err);
  }
};

export const SearchByStocklevel = async (req, res) => {
  try {
    const { stock } = req.query;
    const productslevelsamestock = await db.Variation.findAll({
      where: {
        stock: stock,
      },
    });

    if (productslevelsamestock.length < 1) {
      res.send("No products available in this  level of stock");
    }
    res.send(productslevelsamestock);
  } catch (err) {
    throw error(err);
  }
};
