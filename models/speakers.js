const mongoose = require('mongoose');

const speakersSchema = mongoose.Schema({
    name: {type:String, unique:true},
    role: String,
    church: String,
    country: String,
    email: String,
});
module.exports = mongoose.model('speakers',speakersSchema);