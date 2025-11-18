
// src/models/Order.js

/**
 * Mongoose schema for Orders and Transactions on the Centra-Clip platform.
 * Represents a transaction where a user purchases a product from a creator.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Order
 * @property {mongoose.Schema.Types.ObjectId} buyer - Reference to the User who made the purchase.
 * @property {mongoose.Schema.Types.ObjectId} creator - Reference to the User who sold the product.
 * @property {mongoose.Schema.Types.ObjectId} product - Reference to the Product that was purchased.
 * @property {number} amount - The total amount paid for the order.
 * @property {string} status - The status of the order.
 * @property {string} paymentId - The ID of the payment transaction.
 * @property {Date} createdAt - The timestamp when the order was created.
 * @property {Date} updatedAt - The timestamp when the order was last updated.
 */
const OrderSchema = new Schema({
  buyer: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  product: {
    type: Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    // Validation: Amount must be a non-negative number.
    min: 0
  },
  status: {
    type: String,
    enum: ['pending', 'completed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  paymentId: {
    type: String,
    // Could be a reference to a Payment model, or a transaction ID from a payment gateway.
    required: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Order Data:
 * {
 *   "buyer": "...user_id_of_buyer...",
 *   "creator": "...user_id_of_creator...",
 *   "product": "...product_id...",
 *   "amount": 150.00,
 *   "status": "completed",
 *   "paymentId": "txn_123456789"
 * }
 */

module.exports = mongoose.model('Order', OrderSchema);
