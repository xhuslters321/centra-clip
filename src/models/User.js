
// src/models/User.js

/**
 * Mongoose schema for User authentication and profile.
 * Represents a user of the Centra-Clip platform, who can be a creator, brand, or admin.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} User
 * @property {string} username - The user's unique username. Must be between 3 and 30 characters.
 * @property {string} email - The user's email address. Must be a valid email format and unique.
 * @property {string} password - The user's hashed password. Min length of 6 characters.
 * @property {string} role - The user's role on the platform.
 * @property {object} profile - The user's public profile information.
 * @property {string} profile.firstName - The user's first name.
 * @property {string} profile.lastName - The user's last name.
 * @property {string} profile.bio - A short biography of the user.
 * @property {string} profile.profilePictureUrl - URL to the user's profile picture.
 * @property {object} profile.socialLinks - Links to the user's social media profiles.
 * @property {string} profile.socialLinks.twitter - Twitter profile URL.
 * @property {string} profile.socialLinks.instagram - Instagram profile URL.
 * @property {string} profile.socialLinks.youtube - YouTube channel URL.
 * @property {Array<mongoose.Schema.Types.ObjectId>} followers - List of users who follow this user.
 * @property {Array<mongoose.Schema.Types.ObjectId>} following - List of users this user follows.
 * @property {object} dashboardStats - Statistics for the user's dashboard.
 * @property {number} dashboardStats.revenue - Total revenue generated.
 * @property {number} dashboardStats.productCount - Total number of products.
 * @property {number} dashboardStats.followerCount - Total number of followers.
 * @property {number} dashboardStats.ordersToday - Number of orders received today.
 * @property {Date} createdAt - The timestamp when the user was created.
 * @property {Date} updatedAt - The timestamp when the user was last updated.
 */
const UserSchema = new Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    // Validation: Must be a valid email format.
    match: [/.+@.+\..+/, 'Please fill a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['creator', 'brand', 'admin'],
    default: 'creator'
  },
  profile: {
    firstName: { type: String, trim: true },
    lastName: { type: String, trim: true },
    bio: { type: String, maxlength: 500 },
    profilePictureUrl: { type: String },
    socialLinks: {
      twitter: { type: String, trim: true },
      instagram: { type: String, trim: true },
      youtube: { type: String, trim: true }
    }
  },
  followers: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  following: [{
    type: Schema.Types.ObjectId,
    ref: 'User'
  }],
  // Note: These stats can be calculated dynamically or updated via triggers for performance.
  // Storing them here for simplicity based on UI mockups.
  dashboardStats: {
    revenue: { type: Number, default: 0 }, // Example: 12450
    productCount: { type: Number, default: 0 }, // Example: 82
    followerCount: { type: Number, default: 0 }, // Example: 2345
    ordersToday: { type: Number, default: 0 } // Example: 16
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example User Data:
 * {
 *   "username": "jane_creator",
 *   "email": "jane.creator@example.com",
 *   "password": "hashed_password",
 *   "role": "creator",
 *   "profile": {
 *     "firstName": "Jane",
 *     "lastName": "Doe",
 *     "bio": "Creating amazing video content for brands.",
 *     "profilePictureUrl": "https://example.com/path/to/profile.jpg",
 *     "socialLinks": {
 *       "twitter": "https://twitter.com/jane_creator",
 *       "instagram": "https://instagram.com/jane_creator"
 *     }
 *   },
 *   "followers": ["...user_ids..."],
 *   "following": ["...user_ids..."],
 *   "dashboardStats": {
 *     "revenue": 12450,
 *     "productCount": 82,
 *     "followerCount": 2345,
 *     "ordersToday": 16
 *   }
 * }
 */

module.exports = mongoose.model('User', UserSchema);
