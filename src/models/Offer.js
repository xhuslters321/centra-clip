
// src/models/Offer.js

/**
 * Mongoose schema for Brand Offers and Pipeline on the Centra-Clip platform.
 * Represents an offer made by a brand to a creator for a sponsored clip or campaign.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Offer
 * @property {string} title - The title of the offer.
 * @property {string} description - A detailed description of the offer, including campaign requirements.
 * @property {mongoose.Schema.Types.ObjectId} brand - Reference to the User (brand) who created the offer.
 * @property {mongoose.Schema.Types.ObjectId} creator - Reference to the User (creator) who is the target of the offer.
 * @property {number} budget - The budget for the offer.
 * @property {string} status - The current stage of the offer in the pipeline.
 * @property {Array<object>} submissions - Submissions made by the creator for this offer.
 * @property {string} submissions.clipId - Reference to the submitted Clip.
 * @property {string} submissions.notes - Notes from the creator about the submission.
 * @property {Date} submissions.submittedAt - Timestamp of the submission.
 * @property {Date} deadline - The deadline for the offer.
 * @property {Date} createdAt - The timestamp when the offer was created.
 * @property {Date} updatedAt - The timestamp when the offer was last updated.
 */
const OfferSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true
  },
  brand: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  budget: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['new_applicants', 'shortlisted', 'in_progress', 'submitted', 'completed', 'rejected'],
    default: 'new_applicants'
  },
  submissions: [{
    clipId: {
      type: Schema.Types.ObjectId,
      ref: 'Clip'
    },
    notes: { type: String },
    submittedAt: { type: Date, default: Date.now }
  }],
  deadline: {
    type: Date
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Offer Data:
 * {
 *   "title": "Sponsored Clip for New Energy Drink",
 *   "description": "Create a 60-second clip showcasing our new product. Details attached.",
 *   "brand": "...user_id_of_brand...",
 *   "creator": "...user_id_of_creator...",
 *   "budget": 2500,
 *   "status": "in_progress",
 *   "submissions": [],
 *   "deadline": "2023-12-31T23:59:59.000Z"
 * }
 */

module.exports = mongoose.model('Offer', OfferSchema);
