
// src/models/Course.js

/**
 * Mongoose schema for Creator Courses on the Centra-Clip platform.
 * Represents a course created by a creator, containing modules, lessons, and quizzes.
 */
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/**
 * @typedef {object} Quiz
 * @property {string} question - The quiz question.
 * @property {Array<string>} options - The possible answers.
 * @property {number} correctAnswerIndex - The index of the correct answer in the options array.
 */
const QuizSchema = new Schema({
  question: { type: String, required: true },
  options: [{ type: String, required: true }],
  correctAnswerIndex: { type: Number, required: true }
});

/**
 * @typedef {object} Lesson
 * @property {string} title - The title of the lesson.
 * @property {string} content - The main content of the lesson (e.g., video URL, text).
 * @property {Array<object>} supplementaryMaterials - Additional materials for the lesson.
 * @property {string} supplementaryMaterials.name - The name of the material.
 * @property {string} supplementaryMaterials.url - The URL to the material.
 * @property {Quiz} quiz - An optional quiz for the lesson.
 */
const LessonSchema = new Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true }, // Could be markdown, video URL, etc.
  supplementaryMaterials: [{
    name: { type: String, required: true },
    url: { type: String, required: true }
  }],
  quiz: QuizSchema
});

/**
 * @typedef {object} Module
 * @property {string} title - The title of the module.
 * @property {string} description - A description of the module.
 * @property {Array<Lesson>} lessons - The lessons within the module.
 */
const ModuleSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String },
  lessons: [LessonSchema]
});

/**
 * @typedef {object} Course
 * @property {string} title - The title of the course.
 * @property {string} description - A description of the course.
 * @property {mongoose.Schema.Types.ObjectId} creator - Reference to the User who created the course.
 * @property {Array<Module>} modules - The modules that make up the course.
 * @property {number} price - The price of the course.
 * @property {string} status - The status of the course.
 * @property {Date} createdAt - The timestamp when the course was created.
 * @property {Date} updatedAt - The timestamp when the course was last updated.
 */
const CourseSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 150
  },
  description: {
    type: String,
    required: true
  },
  creator: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  modules: [ModuleSchema],
  price: {
    type: Number,
    required: true,
    min: 0
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  }
}, {
  timestamps: true // Adds createdAt and updatedAt timestamps
});

/**
 * Example Course Data:
 * {
 *   "title": "The Ultimate Guide to Video Editing",
 *   "description": "Learn everything you need to know to edit videos like a pro.",
 *   "creator": "...user_id_of_creator...",
 *   "price": 299.99,
 *   "status": "published",
 *   "modules": [
 *     {
 *       "title": "Module 1: Getting Started",
 *       "description": "Introduction to the editing software.",
 *       "lessons": [
 *         {
 *           "title": "Lesson 1: The Interface",
 *           "content": "https://example.com/videos/lesson1.mp4",
 *           "supplementaryMaterials": [{ "name": "Keyboard Shortcuts", "url": "https://example.com/docs/shortcuts.pdf" }],
 *           "quiz": {
 *             "question": "What is the shortcut for splitting a clip?",
 *             "options": ["A", "S", "C", "D"],
 *             "correctAnswerIndex": 2
 *           }
 *         }
 *       ]
 *     }
 *   ]
 * }
 */

module.exports = mongoose.model('Course', CourseSchema);
