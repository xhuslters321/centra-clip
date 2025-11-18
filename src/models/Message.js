
// src/models/Message.js

/**
 * Mongoose schema for Messages and Chat on the Centra-Clip platform.
 * Represents a message within a conversation thread between users.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Message
 * @property {mongoose.Schema.Types.ObjectId} threadId - The ID of the conversation thread this message belongs to.
 * @property {mongoose.Schema.Types.ObjectId} fromUser - Reference to the User who sent the message.
 * @property {mongoose.Schema.Types.ObjectId} toUser - Reference to the User who received the message.
 * @property {string} body - The content of the message.
 * @property {boolean} isRead - Flag indicating if the message has been read by the recipient.
 * @property {Date} createdAt - The timestamp when the message was created.
 * @property {Date} updatedAt - The timestamp when the message was last updated.
 */
const MessageSchema = new Schema({
  threadId: {
    type: String, // A unique identifier for the conversation thread.
    required: true,
    index: true
  },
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
  body: {
    type: String,
    required: true,
    maxlength: 5000
  },
  isRead: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Message Data:
 * {
 *   "threadId": "thread_5f8b3c9c1b3a4e001f2e3d4c",
 *   "fromUser": "...user_id_of_sender...",
 *   "toUser": "...user_id_of_receiver...",
 *   "body": "Hello! I'm interested in your offer.",
 *   "isRead": false
 * }
 */

module.exports = mongoose.model('Message', MessageSchema);
