const UserBill = require('../models/UserBill');
const User = require('../models/User');

// @desc    Create new user bill
// @route   POST /api/user-bills
// @access  Public
const createUserBill = async (req, res) => {
  try {
    const { userId, items, sessionId } = req.body;

    // Verify user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    // Calculate totalPrice for each item
    const processedItems = items.map(item => ({
      ...item,
      totalPrice: item.price * item.quantity,
    }));

    const userBill = await UserBill.create({
      user: userId,
      items: processedItems,
      session: sessionId,
    });

    await userBill.populate('user', 'name');

    res.status(201).json({
      success: true,
      data: userBill,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to create user bill',
      error: error.message,
    });
  }
};

// @desc    Update user bill
// @route   PUT /api/user-bills/:id
// @access  Public
const updateUserBill = async (req, res) => {
  try {
    const { items } = req.body;

    // Calculate totalPrice for each item
    const processedItems = items.map(item => ({
      ...item,
      totalPrice: item.price * item.quantity,
    }));

    const userBill = await UserBill.findByIdAndUpdate(
      req.params.id,
      { items: processedItems },
      {
        new: true,
        runValidators: true,
      }
    ).populate('user', 'name');

    if (!userBill) {
      return res.status(404).json({
        success: false,
        message: 'User bill not found',
      });
    }

    res.status(200).json({
      success: true,
      data: userBill,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update user bill',
      error: error.message,
    });
  }
};

// @desc    Delete user bill
// @route   DELETE /api/user-bills/:id
// @access  Public
const deleteUserBill = async (req, res) => {
  try {
    const userBill = await UserBill.findById(req.params.id);

    if (!userBill) {
      return res.status(404).json({
        success: false,
        message: 'User bill not found',
      });
    }

    await userBill.deleteOne();

    res.status(200).json({
      success: true,
      message: 'User bill deleted successfully',
      data: {},
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get all user bills
// @route   GET /api/user-bills
// @access  Public
const getAllUserBills = async (req, res) => {
  try {
    const userBills = await UserBill.find({}).populate('user', 'name');
    res.status(200).json({
      success: true,
      count: userBills.length,
      data: userBills,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

module.exports = {
  createUserBill,
  updateUserBill,
  deleteUserBill,
  getAllUserBills,
};