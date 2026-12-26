import { randomUUID } from "node:crypto";

// In-memory storage: data resets whenever the server restarts.
const products = [];

export function createProduct(req, res) {
  const { name, description = "", price, category = "" } = req.body;

  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "Product name is required." });
  }

  if (price === undefined || !Number.isFinite(Number(price)) || Number(price) < 0) {
    return res.status(400).json({ message: "Price must be a valid non-negative number." });
  }

  const product = {
    id: randomUUID(),
    name: name.trim(),
    description: typeof description === "string" ? description.trim() : "",
    price: Number(price),
    category: typeof category === "string" ? category.trim() : "",
    createdAt: new Date().toISOString()
  };

  products.push(product);
  return res.status(201).json({ message: "Product created successfully.", product });
}

export function getAllProducts(_req, res) {
  return res.status(200).json({ count: products.length, products });
}

export function getProductById(req, res) {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  return res.status(200).json({ product });
}

export function updateProduct(req, res) {
  const product = products.find((item) => item.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found." });
  }

  const { name, description, price, category } = req.body;

  if (name !== undefined && (typeof name !== "string" || !name.trim())) {
    return res.status(400).json({ message: "Product name must be a non-empty string." });
  }

  if (price !== undefined && (!Number.isFinite(Number(price)) || Number(price) < 0)) {
    return res.status(400).json({ message: "Price must be a valid non-negative number." });
  }

  if (description !== undefined && typeof description !== "string") {
    return res.status(400).json({ message: "Description must be a string." });
  }

  if (category !== undefined && typeof category !== "string") {
    return res.status(400).json({ message: "Category must be a string." });
  }

  if (name !== undefined) product.name = name.trim();
  if (description !== undefined) product.description = description.trim();
  if (price !== undefined) product.price = Number(price);
  if (category !== undefined) product.category = category.trim();
  product.updatedAt = new Date().toISOString();

  return res.status(200).json({ message: "Product updated successfully.", product });
}

export function deleteProduct(req, res) {
  const productIndex = products.findIndex((item) => item.id === req.params.id);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Product not found." });
  }

  const [deletedProduct] = products.splice(productIndex, 1);
  return res.status(200).json({ message: "Product deleted successfully.", product: deletedProduct });
}
