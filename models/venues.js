const mongoose = require('mongoose');

const venuesSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    postalCode: {
        type: String,
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    availableCapacity: Number,
    facilities: [{
        type: String
    }],
});

module.exports = mongoose.model('venues', venuesSchema);