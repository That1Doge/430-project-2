const mongoose = require('mongoose');

const QuestSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        maxLength: 100,
    },

    description: {
        type: String,
        trim: true,
        maxLength: 500,
        default: '',
    },

    category: {
        type: String,
        required: true,
        trim: true,
    },

    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Medium',
    },

    progress: {
        type: Number,
        min: 0,
        max: 100,
        default: 0,
    },

    status: {
        type: String,
        enum: ['Active', 'Paused', 'Completed'],
        default: 'Active',
    },

    game: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'User',
        required: true,
    },

    createdDate: {
        type: Date,
        default: Date.now,
    },

    updatedDate: {
        type: Date,
        default: Date.now,
    },

    completedDate: {
        type: Date,
        default: null,
    },
});

module.exports = mongoose.model('Quest', QuestSchema);