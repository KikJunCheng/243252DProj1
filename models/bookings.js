const mongoose = require('mongoose');

const bookingsSchema = mongoose.Schema({
    // Who purchased the ticket?
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true
    },
    //which conference
    conferenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'conferences',
        required: true
    },
    
    // Which ticket/pass was purchased?
    ticketId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'tickets',
        required: true
    },
    //which date going 
    selectedDays: [{
        type: Date
    }],
    // Which seat did the user reserve?
    seatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'seats',
        default: null
    },
     // Actual amount paid at the time of purchase
    amountPaid: {
        type: Number,
        required: true
    },
     bookingDate: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ['Pending', 'Confirmed', 'Cancelled'],
        default: 'Pending'
    },

    paymentStatus: {
        type: String,
        enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
        default: 'Pending'
    }
});
module.exports = mongoose.model('bookings', bookingsSchema);