const express = require('express');
const router = express.Router();
const {
  createUserBill,
  updateUserBill,
  deleteUserBill,
  getAllUserBills,
} = require('../controllers/userBillController');

// POST create new user bill
router.post('/', createUserBill);

// PUT update user bill
router.put('/:id', updateUserBill);

// DELETE user bill
router.delete('/:id', deleteUserBill);

// GET all user bills
router.get('/', getAllUserBills);

module.exports = router;