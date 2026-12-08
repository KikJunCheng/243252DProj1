const mongoose = require('mongoose');

const conferencesSchema = mongoose.Schema({
    title: { type: String, unqiue: true },
    start: {
        date: String,
        time: String
    },
    end: {
        date: String,
        time: String
    },
    speakers: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'speakers'
    }],
    language: String,
    venues: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'venues',
        required: true
    }],
    status: {
        type: String,
        enum: ['Upcoming', 'Ongoing', 'Completed'],
        default: 'Upcoming'
    },
   
    AvgRating: Number,

});
module.exports = mongoose.model('conferences', conferencesSchema);