
// src/models/Product.js

/**
 * Mongoose schema for Products/Offerings on the Centra-Clip platform.
 * Represents a digital product or service offered by a creator.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Product
 * @property {string} name - The name of the product.
 * @property {string} description - A detailed description of the product.
 * @property {number} price - The price of the product.
 * @property {mongoose.Schema.Types.ObjectId} creator - Reference to the User who created this product.
 * @property {string} status - The current status of the product.
 * @property {number} salesCount - The total number of times this product has been sold.
 * @property {object} ratings - The product's rating information.
 * @property {number} ratings.average - The average rating score.
 * @property {number} ratings.count - The total number of ratings received.
 * @property {Array<string>} tags - Keywords or tags associated with the product.
 * @property {string} thumbnailUrl - URL to the product's thumbnail image.
 * @property {Date} createdAt - The timestamp when the product was created.
 * @property {Date} updatedAt - The timestamp when the product was last updated.
 */
const ProductSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000
  },
  price: {
    type: Number,
    required: true,
    // Validation: Price must be a non-negative number.
    min: 0
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['published', 'draft', 'archived'],
    default: 'draft'
  },
  salesCount: {
    type: Number,
    default: 0
  },
  ratings: {
    average: { type: Number, default: 0, min: 0, max: 5 },
    count: { type: Number, default: 0 }
  },
  tags: [{
    type: String,
    trim: true
  }],
  thumbnailUrl: {
    type: String
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Product Data:
 * {
 *   "name": "Custom Video Intro",
 *   "description": "A fully customized 15-second video intro for your brand.",
 *   "price": 150.00,
 *   "creator": "...user_id_of_creator...",
 *   "status": "published",
 *   "salesCount": 42,
 *   "ratings": {
 *     "average": 4.8,
 *     "count": 35
 *   },
 *   "tags": ["video intro", "branding", "animation"],
 *   "thumbnailUrl": "https://example.com/path/to/thumbnail.jpg"
 * }
 */

module.exports = mongoose.model('Product', ProductSchema);
