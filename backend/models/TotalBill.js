const mongoose = require('mongoose');

const totalBillSchema = new mongoose.Schema(
  {
    userBills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserBill',
      },
    ],
    totalAmount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['active', 'closed'],
      default: 'active',
    },
    breakdown: [
      {
        userName: String,
        userId: mongoose.Schema.Types.ObjectId,
        amount: Number,
      },
    ],
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('TotalBill', totalBillSchema);
