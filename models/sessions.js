// A conference can have multiple workshops, sermons, lunch sessions and dinner sessions
const mongoose = require('mongoose');

const sessionsSchema = mongoose.Schema({

    conferenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'conferences',
    },

    title: {
        type: String,
        required: true,
        unique: true
    },

    description: String,

    speakerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'speakers'
    },

    date: {
        type: Date,
        required: true
    },

    startTime: String,

    endTime: String,

    venueId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'venues',
   
    },

    room: String,

    bibleReferences: [String]

});

module.exports = mongoose.model('sessions', sessionsSchema);