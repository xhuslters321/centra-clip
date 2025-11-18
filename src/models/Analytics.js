
// src/models/Analytics.js

/**
 * Mongoose schema for Dashboard Analytics on the Centra-Clip platform.
 * Represents aggregated analytics data for display on user dashboards.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Analytics
 * @property {mongoose.Schema.Types.ObjectId} userId - Reference to the User these analytics belong to.
 * @property {Array<object>} revenueTrends - Time-series data for revenue.
 * @property {Date} revenueTrends.date - The date of the data point.
 * @property {number} revenueTrends.amount - The revenue amount for that date.
 * @property {Array<object>} topCountries - Top countries by revenue or traffic.
 * @property {string} topCountries.country - The country code.
 * @property {number} topCountries.value - The value (e.g., revenue, traffic count).
 * @property {Array<object>} highestRetention - Data on user retention.
 * @property {string} highestRetention.metric - The retention metric.
 * @property {number} highestRetention.value - The value of the metric.
 * @property {Array<object>} trafficSources - Top traffic sources.
 * @property {string} trafficSources.source - The traffic source (e.g., 'Google', 'Direct').
 * @property {number} trafficSources.visits - The number of visits from that source.
 * @property {Date} createdAt - The timestamp when the analytics entry was created.
 * @property {Date} updatedAt - The timestamp when the analytics entry was last updated.
 */
const AnalyticsSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  revenueTrends: [{
    date: { type: Date, required: true },
    amount: { type: Number, required: true }
  }],
  topCountries: [{
    country: { type: String, required: true },
    value: { type: Number, required: true }
  }],
  highestRetention: [{
    metric: { type: String, required: true },
    value: { type: Number, required: true }
  }],
  trafficSources: [{
    source: { type: String, required: true },
    visits: { type: Number, required: true }
  }]
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Analytics Data:
 * {
 *   "userId": "...user_id...",
 *   "revenueTrends": [
 *     { "date": "2023-10-01T00:00:00.000Z", "amount": 1200 },
 *     { "date": "2023-11-01T00:00:00.000Z", "amount": 1500 }
 *   ],
 *   "topCountries": [
 *     { "country": "US", "value": 5000 },
 *     { "country": "CA", "value": 2500 }
 *   ],
 *   "highestRetention": [
 *     { "metric": "30-day", "value": 0.45 }
 *   ],
 *   "trafficSources": [
 *     { "source": "YouTube", "visits": 12000 },
 *     { "source": "Direct", "visits": 8500 }
 *   ]
 * }
 */

module.exports = mongoose.model('Analytics', AnalyticsSchema);
