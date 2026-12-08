const mongoose = require('mongoose');

const feedbacksSchema = mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },

    conferenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'conferences',
        required: true
    },

    rating: {
        type: Number,
        min: 1,
        max: 5,
        required: true
    },

    review: {
        type: String,
        required: true
    },

    feedbackDate: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('feedbacks', feedbacksSchema);