const mongoose = require('mongoose');

const seatsSchema = mongoose.Schema({

    conferenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'conferences',
    },
    venueId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'venues',
    },
    seatNumber: {
        type: String,
        required: true,
    },

    seatingCategory: {
        type: String,
        enum: ['Standard', 'VIP'],
        required: true
    },

    status: {
        type: String,
        enum: ['Available', 'Booked'],
        default: 'Available'
    }

});

module.exports = mongoose.model('seats', seatsSchema);