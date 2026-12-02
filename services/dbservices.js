const mongoose = require('mongoose');
const event = require("../models/event.js");
const organizer = require("../models/organizer.js");
mongoose.set('debug', true);

let db = {
    async connect() {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/')
        }
        catch (e) {

        }
    }
}