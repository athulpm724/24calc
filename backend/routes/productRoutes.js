const express = require('express');
const router = express.Router();
const {
  createProduct,
  updateProduct,
  getAllProducts,
} = require('../controllers/productController');

// POST create new product
router.post('/', createProduct);

// PUT update product
router.put('/:id', updateProduct);

// GET all products
router.get('/', getAllProducts);

module.exports = router;