const express = require('express');
const router = express.Router();
const {
  generateTotalBill,
  updateTotalBill,
  getTotalBillById,
  getAllTotalBills,
} = require('../controllers/totalBillController');

// POST generate new total bill
router.post('/', generateTotalBill);

// PUT update total bill
router.put('/:id', updateTotalBill);

// GET total bill by ID
router.get('/:id', getTotalBillById);

// GET all total bills
router.get('/', getAllTotalBills);

module.exports = router;