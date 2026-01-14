const TotalBill = require('../models/TotalBill');
const UserBill = require('../models/UserBill');
const User = require('../models/User');

// @desc    Generate total bill
// @route   POST /api/total-bills
// @access  Public
const generateTotalBill = async (req, res) => {
  try {
    const { userBillIds } = req.body;

    // Get all user bills
    const userBills = await UserBill.find({
      _id: { $in: userBillIds },
    }).populate('user', 'name');

    if (userBills.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'No user bills found',
      });
    }

    // Calculate total amount and breakdown
    let totalAmount = 0;
    const breakdown = [];

    for (const userBill of userBills) {
      totalAmount += userBill.totalAmount;
      breakdown.push({
        userName: userBill.user.name,
        userId: userBill.user._id,
        amount: userBill.totalAmount,
      });
    }

    // Create total bill
    const totalBill = await TotalBill.create({
      userBills: userBillIds,
      totalAmount,
      breakdown,
    });

    // Update user bills with session reference
    await UserBill.updateMany(
      { _id: { $in: userBillIds } },
      { session: totalBill._id }
    );

    await totalBill.populate('userBills');

    res.status(201).json({
      success: true,
      data: totalBill,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to generate total bill',
      error: error.message,
    });
  }
};

// @desc    Update total bill
// @route   PUT /api/total-bills/:id
// @access  Public
const updateTotalBill = async (req, res) => {
  try {
    const { userBillIds } = req.body;

    const totalBill = await TotalBill.findById(req.params.id);

    if (!totalBill) {
      return res.status(404).json({
        success: false,
        message: 'Total bill not found',
      });
    }

    // Get all user bills
    const userBills = await UserBill.find({
      _id: { $in: userBillIds },
    }).populate('user', 'name');

    // Recalculate total amount and breakdown
    let totalAmount = 0;
    const breakdown = [];

    for (const userBill of userBills) {
      totalAmount += userBill.totalAmount;
      breakdown.push({
        userName: userBill.user.name,
        userId: userBill.user._id,
        amount: userBill.totalAmount,
      });
    }

    totalBill.userBills = userBillIds;
    totalBill.totalAmount = totalAmount;
    totalBill.breakdown = breakdown;

    await totalBill.save();
    await totalBill.populate('userBills');

    res.status(200).json({
      success: true,
      data: totalBill,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Failed to update total bill',
      error: error.message,
    });
  }
};

// @desc    Get total bill by ID
// @route   GET /api/total-bills/:id
// @access  Public
const getTotalBillById = async (req, res) => {
  try {
    const totalBill = await TotalBill.findById(req.params.id).populate({
      path: 'userBills',
      populate: {
        path: 'user',
        select: 'name',
      },
    });

    if (!totalBill) {
      return res.status(404).json({
        success: false,
        message: 'Total bill not found',
      });
    }

    res.status(200).json({
      success: true,
      data: totalBill,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message,
    });
  }
};

// @desc    Get all total bills
// @route   GET /api/total-bills
// @access  Public
const getAllTotalBills = async (req, res) => {
  try {
    const totalBills = await TotalBill.find({}).populate({
      path: 'userBills',
      populate: {
        path: 'user',
        select: 'name',
      },
    });
    res.status(200).json({
      success: true,
      count: totalBills.length,
      data: totalBills,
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
  generateTotalBill,
  updateTotalBill,
  getTotalBillById,
  getAllTotalBills,
};