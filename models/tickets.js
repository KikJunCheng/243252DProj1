const mongoose = require('mongoose');

const ticketsSchema = mongoose.Schema({
    //early bird price, original price, late commer price

    conferenceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'conferences',
       
    },

    passType: {
        type: String,
        required: true
    },

    seatType:{
        type:String,
        enum:['Standard','VIP'],
        required:true
    },

    //pricings 
    pricing: {
        earlyBird: {
            price: Number,
            startDate: Date,
            endDate: Date
        },

        regular: {
            price: Number,
            startDate: Date,
            endDate: Date
        },

        lateRegistration: {
            price: Number,
            startDate: Date,
            endDate: Date
        }
    },

    totalQuantity: Number,
    availableQuantity:Number,
    description: String,

    status: {
        type: String,
        enum: ['Available', 'Sold Out','Unavailable'],
        default: 'Available'
    } // only can be available or sold out

    
});
module.exports = mongoose.model('tickets', ticketsSchema);