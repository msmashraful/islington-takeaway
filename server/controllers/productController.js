const {
  getAllProductsFromDB,
  getProductByIdFromDB,
  createProductInDB,
  updateProductInDB,
  deleteProductFromDB,
} = require("../models/productModel");

const getAllProducts = async (req, res) => {
  try {
    const products = await getAllProductsFromDB();
    console.log("GET /api/products =>", products);
    res.json(products);
  } catch (error) {
    console.error("Get all products error:", error);
    res.status(500).json({ message: error.message });
  }
};

const getSingleProduct = async (req, res) => {
  try {
    const product = await getProductByIdFromDB(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "Name, price and category are required" });
    }

    let imagePath = null;

    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const result = await createProductInDB({
      name,
      description,
      price: Number(price),
      image: imagePath,
      category,
    });

    res.status(201).json({
      message: "Menu item created successfully",
      productId: result.id,
    });
  } catch (error) {
    console.error("Create menu item error:", error);
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;
    const existingProduct = await getProductByIdFromDB(req.params.id);

    if (!existingProduct) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    let imagePath = existingProduct.image;

    if (req.file) {
      imagePath = `/uploads/${req.file.filename}`;
    }

    const result = await updateProductInDB({
      id: req.params.id,
      name,
      description,
      price: Number(price),
      image: imagePath,
      category,
    });

    if (!result.updated) {
      return res.status(400).json({ message: "Update failed" });
    }

    res.json({ message: "Menu item updated successfully" });
  } catch (error) {
    console.error("Update menu item error:", error);
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const result = await deleteProductFromDB(req.params.id);

    if (!result.deleted) {
      return res.status(404).json({ message: "Menu item not found" });
    }

    res.json({ message: "Menu item deleted successfully" });
  } catch (error) {
    console.error("Delete menu item error:", error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getAllProducts,
  getSingleProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};