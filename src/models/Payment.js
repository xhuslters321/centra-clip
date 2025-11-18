
// src/models/Payment.js

/**
 * Mongoose schema for Payment and Escrow on the Centra-Clip platform.
 * Represents a payment transaction, including escrow status for offer-based payments.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Payment
 * @property {mongoose.Schema.Types.ObjectId} fromUser - Reference to the User making the payment.
 * @property {mongoose.Schema.Types.ObjectId} toUser - Reference to the User receiving the payment.
 * @property {number} amount - The amount of the payment.
 * @property {string} currency - The currency of the payment (e.g., 'USD').
 * @property {string} status - The status of the payment.
 * @property {string} escrowStatus - The escrow status for offer-related payments.
 * @property {mongoose.Schema.Types.ObjectId} orderId - Reference to the Order associated with this payment (for product purchases).
 * @property {mongoose.Schema.Types.ObjectId} offerId - Reference to the Offer associated with this payment (for brand deals).
 * @property {string} transactionId - The transaction ID from the payment gateway (e.g., Stripe, PayPal).
 * @property {object} dispute - Information about any disputes filed for this payment.
 * @property {string} dispute.reason - The reason for the dispute.
 * @property {string} dispute.status - The status of the dispute.
 * @property {Date} createdAt - The timestamp when the payment was created.
 * @property {Date} updatedAt - The timestamp when the payment was last updated.
 */
const PaymentSchema = new Schema({
  fromUser: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  toUser: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  currency: {
    type: String,
    default: 'USD'
  },
  status: {
    type: String,
    enum: ['succeeded', 'pending', 'failed'],
    default: 'pending'
  },
  escrowStatus: {
    type: String,
    enum: ['held', 'released', 'disputed', 'not_applicable'],
    default: 'not_applicable'
  },
  orderId: {
    type: Schema.Types.ObjectId,
    ref: 'Order'
  },
  offerId: {
    type: Schema.Types.ObjectId,
    ref: 'Offer'
  },
  transactionId: {
    type: String,
    required: true,
    unique: true
  },
  dispute: {
    reason: { type: String },
    status: {
      type: String,
      enum: ['open', 'resolved', 'closed']
    }
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Payment Data:
 * {
 *   "fromUser": "...user_id_of_brand...",
 *   "toUser": "...user_id_of_creator...",
 *   "amount": 2500,
 *   "currency": "USD",
 *   "status": "succeeded",
 *   "escrowStatus": "released",
 *   "offerId": "...offer_id...",
 *   "transactionId": "pi_123456789"
 * }
 */

module.exports = mongoose.model('Payment', PaymentSchema);
