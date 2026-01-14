const mongoose = require('mongoose');

const userBillSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Please provide a user'],
    },
    items: [
      {
        productName: {
          type: String,
          required: true,
        },
        productType: {
          type: String,
          required: true,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        totalPrice: {
          type: Number,
          required: true,
        },
      },
    ],
    totalAmount: {
      type: Number,
      default: 0,
    },
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'TotalBill',
    },
  },
  {
    timestamps: true,
  }
);

// Calculate total amount before saving
userBillSchema.pre('save', function (next) {
  this.totalAmount = this.items.reduce((sum, item) => sum + item.totalPrice, 0);
  next();
});

module.exports = mongoose.model('UserBill', userBillSchema);
