const express = require('express');
const router = express.Router();
const { createUser, getAllUsers } = require('../controllers/userController');

// POST create new user
router.post('/', createUser);

// GET all users
router.get('/', getAllUsers);

module.exports = router;