import PDFDocument from "pdfkit";
import fs from "fs";
import db from "../models/index.js";
import { where } from "sequelize";
export const CategoryReport = async (req, res) => {
  try {
    const products = await db.Product.findAll({
      attributes: ["id", "name_product", "category_product"],
      include: [
        {
          model: db.Variation,
          as: "variation",
          attributes: ["id", "id_product", "stock"],
        },
      ],
    });

    if (!products || products.length === 0) {
      return res.send("There are no products available.");
    }

    let totalStock = 0;
    products.forEach((product) => {
      product.variation.forEach((v) => {
        totalStock += v.stock || 0;
      });
    });

    const doc = new PDFDocument();
    const filePath = "report.pdf";
    doc.pipe(fs.createWriteStream(filePath));

    doc.fontSize(20).text("Category Report", { align: "center" });
    doc.moveDown();

    products.forEach((product) => {
      doc.fontSize(14).text(`Category: ${product.category_product}`);
      doc.text(`Product: ${product.name_product}`);
      product.variation.forEach((v) => {
        doc.text(`   Variation ID: ${v.id} | Stock: ${v.stock}`);
      });
      doc.moveDown();
    });

    doc.moveDown();
    doc.fontSize(16).text(`Total stock across all products: ${totalStock}`, {
      align: "right",
    });

    doc.end();

    res.send("The file has been generated successfully!");
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while generating the report.");
  }
};
