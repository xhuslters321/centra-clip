
// src/models/Clip.js

/**
 * Mongoose schema for Video Clips and Media on the Centra-Clip platform.
 * Represents a video clip uploaded by a creator.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Clip
 * @property {string} title - The title of the clip.
 * @property {string} description - A description of the clip.
 * @property {string} url - The URL where the clip is stored.
 * @property {mongoose.Schema.Types.ObjectId} creator - Reference to the User who uploaded the clip.
 * @property {number} duration - The duration of the clip in seconds.
 * @property {object} analytics - Analytics for the clip.
 * @property {number} analytics.views - The number of times the clip has been viewed.
 * @property {number} analytics.likes - The number of likes the clip has received.
 * @property {number} analytics.commentsCount - The number of comments on the clip.
 * @property {Array<string>} tags - Tags associated with the clip.
 * @property {string} thumbnailUrl - URL to the clip's thumbnail image.
 * @property {Date} createdAt - The timestamp when the clip was created.
 * @property {Date} updatedAt - The timestamp when the clip was last updated.
 */
const ClipSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  description: {
    type: String,
    maxlength: 5000
  },
  url: {
    type: String,
    required: true
    // Validation: Should be a valid URL.
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  duration: {
    type: Number // Duration in seconds
  },
  analytics: {
    views: { type: Number, default: 0 },
    likes: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 }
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
 * Example Clip Data:
 * {
 *   "title": "My Awesome New Clip",
 *   "description": "Check out this amazing clip I created!",
 *   "url": "https://storage.googleapis.com/centra-clip-bucket/clips/clip123.mp4",
 *   "creator": "...user_id_of_creator...",
 *   "duration": 65,
 *   "analytics": {
 *     "views": 10500,
 *     "likes": 1200,
 *     "commentsCount": 85
 *   },
 *   "tags": ["gaming", "funny", "esports"],
 *   "thumbnailUrl": "https://example.com/path/to/clip-thumbnail.jpg"
 * }
 */

module.exports = mongoose.model('Clip', ClipSchema);
