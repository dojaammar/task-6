
const path = require('path');
const fs = require('fs');
const ProductModel = require('../models/product');
const { writeJSONFile } = require('../utils/fileUtils');

class ProductController {
  static getAll(req, res) {
    const all = ProductModel.getAll();
    res.status(200).json(all);
  }

  static getById(req, res) {
    const id = parseInt(req.params.id);
    const product = ProductModel.getById(id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json(product);
  }

  static create(req, res) {
    const created = ProductModel.create(req.body);
    res.status(201).json(created);
  }

  static update(req, res) {
    const id = parseInt(req.params.id);
    const updated = ProductModel.update(id, req.body);
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json(updated);
  }

  static delete(req, res) {
    const id = parseInt(req.params.id);
    const deleted = ProductModel.delete(id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.status(200).json({ message: 'Product deleted' });
  }

  static exportJSON(req, res) {
    const data = ProductModel.getAll();
    const filename = 'products.json';
    const filePath = writeJSONFile(filename, data); 
    const downloadUrl = `${req.protocol}:
    res.status(200).json({ message: 'Products exported', download: downloadUrl });
  }
}

module.exports = ProductController;
