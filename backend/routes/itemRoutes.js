const express = require('express');
const router = express.Router();
const {
  getAllItems,
  getItemById,
  createItem,
  deleteItem,
} = require('../controllers/itemController');

// GET all items
router.get('/', getAllItems);

// GET single item by ID
router.get('/:id', getItemById);

// POST create new item
router.post('/', createItem);

// DELETE item
router.delete('/:id', deleteItem);

module.exports = router;
