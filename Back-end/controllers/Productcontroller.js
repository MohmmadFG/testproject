import { where } from "sequelize";
import db from "../models/index.js";
import { Redisclient } from "../config/rediseconfg.js";
import { uploadImageURL } from "../services/s3ops.js";
//////////// add functions
export const addProduct = async (req, res) => {
  try {
    const {
      name_product,
      description_product,
      category_product,
      discounts,
      discountType,
    } = req.body;

    const newProduct = await db.Product.create(
      {
        name_product,
        description_product,
        category_product,
        discounts,
        discountType,
      },
      {
        include: [{ model: db.Variation, as: "variation" }],
        validate: true,
      }
    );
    if (newProduct != null) {
      const productJSON = newProduct.toJSON();

      await Redisclient.set(
        `product:${newProduct.id}`,
        JSON.stringify(productJSON)
      );

      res.status(201).json(productJSON);
    }
  } catch (error) {
    res.status(500).json({ message: "Error creating product" });
  }
};

export const addvariation = async (req, res) => {
  try {
    const { id_product, color, size, price, imagename, stock } = req.body;
    let imageurl = await uploadImageURL(imagename);

    const product = await db.Product.findByPk(id_product);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    const variant = await db.Variation.create({
      id_product,
      color,
      size,
      imageurl,
      price,
      stock,
    });
    if (variant != null) {
      await Redisclient.set(`variant:${variant.id}`, JSON.stringify(variant));
      res.status(201).json({
        message: "Variant added successfully",
        data: variant,
      });
    }
  } catch (error) {
    res.status(500).json({ message: "Error creating variation" });
  }
};
//////////// delete functions

export const deleteProduct = async (req, res) => {
  try {
    const id_product = req.query.id_product;
    if (id_product == null || id_product == "") {
      return res.status(404).json({ message: "id_product not empty" });
    }
    const delete_cont_product = await db.Product.destroy({
      where: { id: id_product },
    });
    if (delete_cont_product > 0) {
      await Redisclient.del(`product:${id_product}`);
      res.status(200).send("product is delete");
    }
  } catch (err) {
    res.status(500).json({ message: "Error delete  product" });
  }
};

export const deleteVariation = async (req, res) => {
  try {
    const id_variation = req.query.id_variation;
    console.log("id_variation:", id_variation);
    if (id_variation == null || id_variation == "") {
      return res.status(404).json({ message: "id_variation not empty" });
    }
    const delete_cont_variation = await db.Variation.destroy({
      where: { id: id_variation },
    });
    if (delete_cont_variation > 0) {
      await Redisclient.del(`variant:${id_variation}`);

      res.status(200).send("Variation is delete");
    }
  } catch (err) {
    res.status(500).json({ message: "Error delete  Variation" });
  }
};
//////////// update functions

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    if (id == null || id == "") {
      res.status(400).json({ message: "id not exit in requset" });
    }
    const { name_product, description_product, discountType, discounts } =
      req.body;
    const updateData = {};

    if (name_product != null && name_product != "")
      updateData.name_product = name_product;
    if (description_product != null && description_product != "")
      updateData.description_product = description_product;
    if (discountType != null && discountType != "")
      updateData.discountType = discountType;
    if (discounts != null && discounts > 0) updateData.discounts = discounts;
    const [updatedRows] = await db.Product.update(updateData, {
      where: { id: id },
    });
    if (updatedRows === 0) {
      return res.status(404).json({ message: "Variation not found" });
    }
    const updatedProduct = await db.Product.findByPk(id);
    await Redisclient.set(`product:${id}`, JSON.stringify(updatedProduct));

    res.status(200).json({ updatedRows });
  } catch (err) {
    res.status(500).json({ message: "Error updated product" });
  }
};

export const updateVariation = async (req, res) => {
  try {
    const { id } = req.params;
    console.log("id vera:" + id);
    if (id == null || id == "") {
      res.status(400).json({ message: "id not exit in requset" });
    }
    const { color, size, price, stock, imagename } = req.body;
    const updateData = {};

    if (color != null && color != "") updateData.color = color;
    if (size != null && size != "") updateData.size = size;
    if (price != null && price > 0) updateData.price = price;
    if (stock != null && stock > 0) updateData.stock = stock;
    if (imagename != null && imagename != "") {
      let imageurl = await uploadImageURL(imagename);

      updateData.imageurl = imageurl;
    }
    const [updatedRows] = await db.Variation.update(updateData, {
      where: { id: id },
    });
    if (updatedRows === 0) {
      return res.status(404).json({ message: "Variation not found" });
    }
    const updatedVariation = await db.Variation.findByPk(id);
    await Redisclient.set(`variant:${id}`, JSON.stringify(updatedVariation));
    res.status(200).json({ updatedRows });
  } catch (err) {
    res.status(500).json({ message: "Error updated  Variation" });
  }
};
//////////// View functions

export const allproduct = async (req, res) => {
  let keys = [];
  let cursor = "0";

  try {
    do {
      const result = await Redisclient.scan(cursor, { MATCH: "product:*" });

      cursor = result.cursor;
      keys.push(...result.keys);
    } while (cursor !== "0");

    const productsRdise = await Redisclient.mGet(keys);

    const parsedProducts = productsRdise
      .map((p) => (p ? JSON.parse(p) : null))
      .filter((p) => p);
    if (parsedProducts.length > 0) {
      console.log("from Redis");
      return res.status(200).send(parsedProducts);
    }
    console.log("form database");

    const products = await db.Product.findAll();
    if (products.length < 1) {
      res.status(400).json({ message: "no product exit" });
    }

    return res.status(200).send(products);
  } catch (err) {
    res.status(500).json({ message: "Error get all  product" });
  }
};
export const allproductVariation = async (req, res) => {
  let keys = [];
  let cursor = "0";

  try {
    do {
      const result = await Redisclient.scan(cursor, { MATCH: "variant:*" });

      cursor = result.cursor;
      keys.push(...result.keys);
    } while (cursor !== "0");

    const variantRdise = await Redisclient.mGet(keys);

    const parsedvariant = variantRdise
      .map((p) => (p ? JSON.parse(p) : null))
      .filter((p) => p);
    if (parsedvariant.length > 0) {
      console.log("from Redis");
      return res.status(200).send(parsedvariant);
    }
    const productsVariation = await db.Variation.findAll({
      attributes: [
        "id",
        "id_product",
        "color",
        "size",
        "price",
        "stock",
        "imageurl",
      ],
    });
    if (productsVariation.length < 1) {
      res.status(400).json({ message: "no product exit" });
    }
    return res.status(200).send(productsVariation);
  } catch (err) {
    res.status(500).json({ message: "Error get all  product  Variation " });
  }
};
