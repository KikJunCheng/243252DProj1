const mongoose = require('mongoose');
const conference = require("../models/conferences.js");
const user = require("../models/users.js");
const seat = require("../models/seats.js");
const speaker = require("../models/speakers.js");
const session = require("../models/sessions.js");
const ticket = require("../models/tickets.js");
const venue = require("../models/venues.js");
const booking = require("../models/bookings.js");
const feedback = require('../models/feedbacks.js');


mongoose.set('debug', true);

let db = {
    async connect() {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/conferenceManagement');
            return "Connected to Mongo DB"
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error connecting to Mongo DB");
        }
    },


    //1. Conference Management (Admin)
    async addConference(title, startDate, startTime, endDate, endTime, language, status) {
        try {
            await conference.create({
                title: title,
                start: {
                    date: startDate,
                    time: startTime
                },
                end: {
                    date: endDate,
                    time: endTime
                },

                language: language,

                status: status
            });

            return `Conference name: ${title} has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Conference name: ${title} was not added.`);
        }
    },
    //udpate conference
    async updateConferenceById(id, updates) {
        try {
            let result = await conference.findByIdAndUpdate(id, updates);

            if (!result) {
                return "Unable to find record to update.";
            }
            else {
                return "Conference has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating conference");
        }
    },
    //delete conference
    async deleteConferenceById(conferenceId) {
        try {
            let result = await conference.findByIdAndDelete(conferenceId);

            if (!result) {
                return "Unable to find conference to delete.";
            }
            else {
                return "Conference is deleted!";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error deleting conference");
        }
    },
    async daysBeforeConference(title) {
        try {
            let result = await conference.findOne({
                title: new RegExp(title, 'i')
            });

            if (!result) return "Cannot find conference.";

            let currentDate = new Date();
            let startDate = new Date(result.start.date);

            let difference = startDate - currentDate;

            if (difference < 0) {
                return "Conference has already started.";
            }
            else if (difference === 0) {
                return "Conference starts now.";
            }
            else {
                let daysLeft = Math.floor(
                    difference / (1000 * 60 * 60 * 24)
                );

                return daysLeft;
            }

        } catch (e) {
            console.log(e.message);
            throw new Error("Error calculating days before conference");
        }
    },
    //sort conference by language type
    async searchByLanguage(conditions) {
        try {
            let results = await conference.find(conditions);

            if (results.length === 0) {
                return "Cannot find conference.";
            }

            let conferenceDetails = [];

            for (let i = 0; i < results.length; i++) {

                // Get days and hours left for this conference
                let timeLeft = await this.daysBeforeConference(results[i].title);

                // Store conference details
                for (let i = 0; i < results.length; i++) {

                    conferenceDetails[i] = {
                        name: results[i].title,
                        startDate: results[i].start.date,
                        startTime: results[i].start.time,
                        endDate: results[i].end.date,
                        endTime: results[i].end.time,
                        status: results[i].status,
                        timeLeft: timeLeft
                    };
                }
            }

            return conferenceDetails;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error retrieving conference");
        }
    },
    //sort conference by venue type
    async searchConferenceByVenue(venuePostalCode) {
        try {
            // Find the venue using postal code
            let venueSelected = await venue.findOne({
                postalCode: venuePostalCode
            });
            console.log(venueSelected);
            if (!venueSelected) {
                return "Venue not found.";
            }

            let venueId = venueSelected._id;

            // Find conferences using venue ID
            let results = await conference.find({
                venues: venueId
            });

            if (results.length === 0) {
                return "No conferences found at this venue.";
            }

            let conferenceDetails = [];

            for (let i = 0; i < results.length; i++) {

                // Get days and hours left
                let timeLeft = await this.daysBeforeConference(results[i].title);

                conferenceDetails[i] = {
                    name: results[i].title,
                    startDate: results[i].start.date,
                    startTime: results[i].start.time,
                    endDate: results[i].end.date,
                    endTime: results[i].end.time,
                    status: results[i].status,
                    timeLeft: timeLeft
                };
            }

            return conferenceDetails;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error searching conference by venue");
        }
    },
    //sort conferences by the session types
    async searchConferenceBySessionTitle(title) {
        try {
            let sessions = await session.find({
                title: new RegExp(title, 'i')
            });

            console.log("Sessions found:", sessions);

            if (sessions.length === 0) return "Session not found";

            let conferenceIds = [];

            for (let i = 0; i < sessions.length; i++) {
                conferenceIds[i] = sessions[i].conferenceId;
            }

            console.log("Conference IDs:", conferenceIds);

            let results = [];

            for (let i = 0; i < conferenceIds.length; i++) {
                let conferences = await conference.findById(conferenceIds[i]);

                console.log("Conference found:", conferences);

                if (conferences) {
                    results[i] = conferences.title;
                }
            }

            console.log(results);

            if (results.length === 0) return "Cannot find conference.";
            else return results;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error searching conference by session title");
        }
    },

    //Speaker management 
    async addSpeaker(name, role, church, country, email) {
        try {
            await speaker.create({
                name: name,
                role: role,
                church: church,
                country: country,
                email: email
            });

            return `Speaker: ${name} has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Speaker: ${name} was not added.`);
        }
    },
    async updateSpeakerById(speakerId, updates) {
        try {
            let result = await speaker.findByIdAndUpdate(speakerId, updates);

            if (!result) {
                return "Unable to find speaker to update.";
            }
            else {
                return "Speaker has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating speaker.");
        }
    },
    //delete speaker
    async deleteSpeakerById(speakerId) {
        try {
            // Find speaker
            let speakerDetails = await speaker.findById(speakerId);

            if (!speakerDetails) {
                return "Speaker not found.";
            }

            // Delete speaker
            await speaker.findByIdAndDelete(speakerId);

            return `Speaker: ${speakerDetails.name} has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete speaker.");
        }
    },
    //Assign speaker 
    async assignSpeakerToConference(title, speakerId) {
        try {
            let speakerDetails = await speaker.findById(speakerId);

            if (!speakerDetails) {
                return "Speaker not found.";
            }

            let result = await conference.findOne({
                title: new RegExp(title, 'i')
            });

            if (!result) {
                return "Unable to assign speaker.";
            }

            let speakers = result.speakers;

            speakers[speakers.length] = speakerDetails._id;

            result = await conference.findOneAndUpdate(
                {
                    title: new RegExp(title, 'i')
                },
                {
                    speakers: speakers
                }
            );

            return `Speaker: ${speakerDetails.name} has been assigned to conference: ${result.title}`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign speaker to conference.");
        }
    },
    async assignConferenceAVenue(title, venueId) {
        try {
            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(title, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find venue
            let venueDetails = await venue.findById(venueId);

            if (!venueDetails) {
                return "Venue not found.";
            }

            // Assign venue to conference
            let result = await conference.findOneAndUpdate(
                {
                    title: new RegExp(title, 'i')
                },
                {
                    venues: venueId

                },
                { new: true }
            );

            if (!result) {
                return "Unable to assign venue to conference.";
            }

            return `Venue: ${venueDetails.name} has been assigned to conference: ${result.title}`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign venue to conference.");
        }
    },
    //venue management
    //add venue
    async addVenue(name, address, postalCode, capacity, facilities, availableCapacity) {
        try {
            await venue.create({
                name: name,
                address: address,
                postalCode: postalCode,
                capacity: capacity,
                facilities: facilities,
                availableCapacity: availableCapacity
            });

            return `Venue: ${name} has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Venue: ${name} was not added.`);
        }
    },
    //update venue
    async updateVenueById(venueId, updates) {
        try {
            let result = await venue.findByIdAndUpdate(venueId, updates);

            if (!result) {
                return "Unable to find venue to update.";
            }
            else {
                return "Venue has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating venue.");
        }
    },
    //delete venue
    async deleteVenueById(venueId) {
        try {
            // Find venue
            let venueDetails = await venue.findById(venueId);

            if (!venueDetails) {
                return "Venue not found.";
            }

            // Delete venue
            await venue.findByIdAndDelete(venueId);

            return `Venue: ${venueDetails.name} has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete venue.");
        }
    },

    //Session Management
    async addSession(title, description, date, startTime, endTime,) {
        try {
            await session.create({
                title: title,
                description: description,
                date: date,
                startTime: startTime,
                endTime: endTime,

                // bibleReferences: bibleReferences
            });

            return `Session: ${title} has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Session: ${title} was not added.`);
        }
    },
    //update session
    async updateSessionById(sessionId, updates) {
        try {
            let result = await session.findByIdAndUpdate(sessionId, updates);

            if (!result) {
                return "Unable to find session to update.";
            }
            else {
                return "Session has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating session.");
        }
    },
    //delete session
    async deleteSessionById(sessionId) {
        try {
            // Find session
            let sessionDetails = await session.findById(sessionId);

            if (!sessionDetails) {
                return "Session not found.";
            }

            // Delete session
            await session.findByIdAndDelete(sessionId);

            return `Session: ${sessionDetails.title} has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete session.");
        }
    },
    //Assign Session 
    async setVenueAndConferenceToSession(title, conferenceId, venueId, room) {
        try {
            // Find conference
            let conferenceDetails = await conference.findById(conferenceId);

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find venue
            let venueDetails = await venue.findById(venueId);

            if (!venueDetails) {
                return "Venue not found.";
            }

            // Check whether venue belongs to conference
            let venueFound = false;

            for (let i = 0; i < conferenceDetails.venues.length; i++) {
                if (conferenceDetails.venues[i].toString() === venueId) {
                    venueFound = true;
                }
            }

            if (!venueFound) {
                return "This venue does not belong to the selected conference.";
            }
            // Check whether selected room exists in venue facilities
            let roomFound = false;

            for (let i = 0; i < venueDetails.facilities.length; i++) {
                let facilities = venueDetails.facilities[i].split(',');

                for (let j = 0; j < facilities.length; j++) {
                    if (facilities[j].trim().toLowerCase() === room.toLowerCase()) {
                        roomFound = true;
                    }
                }
            }

            if (!roomFound) {
                return "Room is not available at this venue.";
            }

            // Assign conference and venue to session
            let result = await session.findOneAndUpdate(
                {
                    title: new RegExp(title, 'i')
                },
                {

                    conferenceId: conferenceId,
                    venueId: venueId,
                    room: room

                },
            );

            if (!result) {
                return "Unable to find session.";
            }

            return `Session: ${result.title} has been assigned to conference: ${conferenceDetails.title} at venue: ${venueDetails.name}`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign venue and conference to session.");
        }
    },
    //Assign speaker to session but some no need speaker
    async assignSpeakerToSession(sessionId, speakerId) {
        try {
            // Find speaker
            let speakerDetails = await speaker.findById(speakerId);

            if (!speakerDetails) {
                return "Speaker not found.";
            }

            // Find session and update speakerId
            let result = await session.findByIdAndUpdate(
                sessionId,
                { speakerId: speakerId },

            );

            if (!result) {
                return "Session not found.";
            }

            return `Speaker ${speakerDetails.name} assigned to session ${result.title} successfully.`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign speaker to session.");
        }
    },
    //Ticket management
    async addTicket(passType, seatType, earlyBirdPrice, earlyBirdStart, earlyBirdEnd, regularPrice, regularStart, regularEnd, latePrice, lateStart, lateEnd, totalQuantity, description, status, availableQuantity) {
        try {
            await ticket.create({
                passType: passType,
                seatType: seatType,
                pricing: {
                    earlyBird: {
                        price: earlyBirdPrice,
                        startDate: earlyBirdStart,
                        endDate: earlyBirdEnd
                    },
                    regular: {
                        price: regularPrice,
                        startDate: regularStart,
                        endDate: regularEnd
                    },
                    lateRegistration: {
                        price: latePrice,
                        startDate: lateStart,
                        endDate: lateEnd
                    }
                },

                totalQuantity: totalQuantity,
                description: description,
                status: status,
                availableQuantity: availableQuantity
            });

            return `Ticket has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Ticket was not added.`);
        }
    },
    //update ticket 
    async updateTicketById(ticketId, updates) {
        try {
            let result = await ticket.findByIdAndUpdate(ticketId, updates);

            if (!result) {
                return "Unable to find ticket to update.";
            }
            else {
                return "Ticket has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating ticket.");
        }
    },
    //delete ticket
    async deleteTicketById(ticketId) {
        try {
            // Find ticket
            let ticketDetails = await ticket.findById(ticketId);

            if (!ticketDetails) {
                return "Ticket not found.";
            }

            // Delete ticket
            await ticket.findByIdAndDelete(ticketId);

            return `Ticket: ${ticketDetails.passType} (${ticketDetails.seatType}) has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete ticket.");
        }
    },
    //assign ticket to conference
    async assignTicketToConference(ticketId, conferenceId) {
        try {
            let conferenceDetails = await conference.findById(conferenceId);

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            let ticketDetails = await ticket.findById(ticketId);

            if (!ticketDetails) {
                return "Ticket not found.";
            }

            let result = await ticket.findByIdAndUpdate(
                ticketId,
                { conferenceId: conferenceId },

            );

            if (!result) {
                return "Unable to assign ticket to conference.";
            }

            return `Ticket has been assigned to conference: ${conferenceDetails.title}`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign ticket to conference.");
        }
    },

    //Add Seat
    async addSeat(seatNumber, seatingCategory, status) {
        try {
            await seat.create({
                seatNumber: seatNumber,
                seatingCategory: seatingCategory,
                status: status
            });

            return `Seat: ${seatNumber} has been added`;
        }
        catch (e) {
            console.log(e.message);
            throw new Error(`Seat: ${seatNumber} was not added.`);
        }
    },
    //update Seat
    async updateSeatById(seatId, updates) {
        try {
            let result = await seat.findByIdAndUpdate(seatId, updates);

            if (!result) {
                return "Unable to find seat to update.";
            }
            else {
                return "Seat has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating seat.");
        }
    },
    //delete Seat
    async deleteSeatById(seatId) {
        try {
            // Find seat
            let seatDetails = await seat.findById(seatId);

            if (!seatDetails) {
                return "Seat not found.";
            }

            // Check if seat is booked
            if (seatDetails.status === 'Booked') {
                return "Cannot delete a booked seat.";
            }

            // Delete seat
            await seat.findByIdAndDelete(seatId);

            return `Seat: ${seatDetails.seatNumber} has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete seat.");
        }
    },
    //link to conference and venue
    async assignSeatToConferenceAndVenue(seatId, conferenceId, venueId) {
        try {
            // Find seat
            let seatDetails = await seat.findById(seatId);

            if (!seatDetails) {
                return "Seat not found.";
            }

            // Find conference
            let conferenceDetails = await conference.findById(conferenceId);

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find venue
            let venueDetails = await venue.findById(venueId);

            if (!venueDetails) {
                return "Venue not found.";
            }

            // Check whether venue belongs to conference
            let venueExists = false;

            for (let i = 0; i < conferenceDetails.venues.length; i++) {
                if (conferenceDetails.venues[i].toString() === venueId) {
                    venueExists = true;
                }
            }

            if (!venueExists) {
                return "This venue is not assigned to the conference.";
            }

            // Assign conference and venue to seat
            await seat.findByIdAndUpdate(seatId, {
                conferenceId: conferenceId,
                venueId: venueId
            });

            return `Seat ${seatDetails.seatNumber} has been assigned to ${conferenceDetails.title} at ${venueDetails.name}.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to assign seat.");
        }
    },
    //add user
    async addUser(name, email, password, contactNumber, isMember) {
        try {

            await user.create({
                name: name,
                email: email,
                password: password,
                contactNumber: contactNumber,
                isMember: isMember
            });

            return `User: ${name} has been registered successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error(`User: ${name} was not registered.`);
        }
    },
    //update user info 
    async updateUserByEmail(email, updates) {
        try {
            let result = await user.findOneAndUpdate({ email: email }, updates);

            if (!result) {
                return "Unable to find user to update.";
            }
            else {
                return "User has been updated successfully.";
            }
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error updating user.");
        }
    },
    //delete user info
    async deleteUserByEmail(email) {
        try {
            // Find user
            let userDetails = await user.findOne({ email: email });

            if (!userDetails) {
                return "User not found.";
            }

            // Delete user
            await user.findOneAndDelete({ email: email });

            return `User: ${userDetails.name} has been deleted successfully.`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to delete user.");
        }
    },
    //buy ticket and seat
    async buyTicketAndSeat(conferenceName, passType, seatNo, userEmail) {
        try {
            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(conferenceName, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find ticket belonging to this conference
            let ticketDetails = await ticket.findOne({
                conferenceId: conferenceDetails._id,
                passType: new RegExp(passType, 'i'),
                status: 'Available'
            });

            if (!ticketDetails) {
                return "This ticket is not available for this conference.";
            }
            //verify User + is user a member
            // Verify User
            let userDetails = await user.findOne({
                email: userEmail
            });

            if (!userDetails) {
                return "User not found. Please register first.";
            }

            // Check membership
            let isMember = userDetails.isMember;

            // Calculate ticket price
            let ticketPrice = await db.currentTicketPrice(
                ticketDetails._id,
                isMember
            );
            if (ticketPrice === null || typeof ticketPrice !== 'object') {
                return ticketPrice;
            }
            //Find whether seat belong to conference and whether seat number valid
            let seatDetails = await seat.findOne({
                seatNumber: seatNo,
                conferenceId: conferenceDetails._id
            });

            if (!seatDetails) {
                return "Seat not found for this conference.";
            }
            //check whether seat category matches ticket seat category
            if (seatDetails.seatingCategory !== ticketDetails.seatType) {
                return `This ticket is for ${ticketDetails.seatType} seats only.`;
            }
            // Check whether seat is available
            if (seatDetails.status !== 'Available') {
                return "This seat has already been booked.";
            }
            // Find venue where the seat belongs
            let venueDetails = await venue.findById(seatDetails.venueId);

            if (!venueDetails) {
                return "Venue not found.";
            }
            // Check ticket quantity
            if (ticketDetails.availableQuantity <= 0) {
                return "This ticket is sold out.";
            }

            // Check venue availability
            if (venueDetails.availableCapacity <= 0) {
                return "No available seats remaining at this venue.";
            }
            // Change seat status to Booked
            await seat.findByIdAndUpdate(seatDetails._id, {
                status: 'Booked'
            });

            // Reduce available ticket quantity by 1
            let newTicketQuantity = ticketDetails.availableQuantity - 1;

            await ticket.findByIdAndUpdate(ticketDetails._id, {
                availableQuantity: newTicketQuantity
            });

            // Reduce available venue capacity by 1
            let newVenueCapacity = venueDetails.availableCapacity - 1;

            await venue.findByIdAndUpdate(venueDetails._id, {
                availableCapacity: newVenueCapacity
            });
            // Get conference start and end dates
            let startDate = new Date(conferenceDetails.start.date);
            let endDate = new Date(conferenceDetails.end.date);

            // Generate all conference dates
            let selectedDays = [];
            let i = 0;

            while (startDate <= endDate) {
                selectedDays[i] = new Date(startDate);

                i++;
                startDate.setDate(startDate.getDate() + 1);
            }
            await booking.create({
                userId: userDetails._id,
                conferenceId: conferenceDetails._id,
                ticketId: ticketDetails._id,
                selectedDays: selectedDays,
                seatId: seatDetails._id,
                amountPaid: ticketPrice.finalPrice,
                status: 'Confirmed',
                paymentStatus: 'Paid'
            });
            return {
                user: userDetails.name,
                conference: conferenceDetails.title,
                passType: ticketDetails.passType,
                membership: isMember,
                seatNo: seatNo,
                priceType: ticketPrice.priceType,
                originalPrice: ticketPrice.originalPrice,
                finalPrice: ticketPrice.finalPrice
            };


        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to purchase ticket.");
        }
    },
    async updateTicketStatusByDate() {
        try {
            let currentDate = new Date();

            let conferences = await conference.find();

            for (let i = 0; i < conferences.length; i++) {

                let startDate = new Date(conferences[i].start.date);

                // If conference has already started
                if (startDate <= currentDate) {

                    await ticket.updateMany(
                        { conferenceId: conferences[i]._id },
                        { status: "Unavailable" }
                    );

                }
                else {
                    // Find tickets belonging to this conference
                    let tickets = await ticket.find({
                        conferenceId: conferences[i]._id
                    });

                    for (let j = 0; j < tickets.length; j++) {

                        // Check available quantity
                        if (tickets[j].availableQuantity <= 0) {

                            await ticket.findByIdAndUpdate(
                                tickets[j]._id,
                                { status: "Sold Out" }
                            );

                        }
                        else {
                            await ticket.findByIdAndUpdate(
                                tickets[j]._id,
                                { status: "Available" }
                            );
                        }
                    }
                }
            }

            return "Ticket statuses updated successfully.";
        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to update ticket statuses.");
        }
    },
    async currentTicketPrice(id, isMember) {
        try {
            // Find ticket
            let ticketChosen = await ticket.findById(id);

            if (!ticketChosen) {
                return "Unable to find ticket type";
            }

            let currentdate = new Date();
            let originalPrice = 0.00;
            let priceType = "";

            let earlyBird = ticketChosen.pricing.earlyBird;
            let regular = ticketChosen.pricing.regular;
            let lateRegistration = ticketChosen.pricing.lateRegistration;

            // Check Early Bird pricing
            if (currentdate >= earlyBird.startDate && currentdate <= earlyBird.endDate) {
                originalPrice = earlyBird.price.toFixed(2);
                priceType = "Early Bird";
            }

            // Check Regular pricing
            else if (currentdate >= regular.startDate && currentdate <= regular.endDate) {
                originalPrice = regular.price.toFixed(2);
                priceType = "Regular";
            }

            // Check Late Registration pricing
            else if (currentdate >= lateRegistration.startDate && currentdate <= lateRegistration.endDate) {
                originalPrice = lateRegistration.price.toFixed(2);
                priceType = "Late Registration";
            }

            else {
                return "Registration is currently closed";
            }

            // Apply member discount
            let finalPrice = originalPrice;

            if (isMember === true) {
                finalPrice = originalPrice * 0.9;
            }

            return {
                priceType: priceType,
                originalPrice: originalPrice,
                isMember: isMember,
                finalPrice: finalPrice
            };

        }
        catch (e) {
            console.log(e.message);
            throw new Error("Error retrieving current ticket price");
        }
    },
    //cancel booking within 5 days
    async cancelBooking(bookingId, userEmail) {
        try {
            // Find user
            let userDetails = await user.findOne({
                email: userEmail
            });

            if (!userDetails) {
                return "User not found.";
            }

            // Find booking
            let bookingDetails = await booking.findById(bookingId);

            if (!bookingDetails) {
                return "Booking not found.";
            }

            // Check if booking belongs to user
            if (bookingDetails.userId.toString() !== userDetails._id.toString()) {
                return "This booking does not belong to you.";
            }

            // Check booking status
            if (bookingDetails.status !== 'Confirmed') {
                return "This booking cannot be cancelled.";
            }

            // Find conference
            let conferenceDetails = await conference.findById(
                bookingDetails.conferenceId
            );

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Check days before conference
            let daysLeft = await db.daysBeforeConference(
                conferenceDetails.title
            );

            if (typeof daysLeft !== 'number') {
                return daysLeft;
            }

            // Only allow cancellation more than 5 days before conference
            if (daysLeft <= 5) {
                return "You can only cancel your booking more than 5 days before the conference.";
            }

            // Find seat
            let seatDetails = await seat.findById(bookingDetails.seatId);

            if (seatDetails) {
                // Change seat status back to Available
                await seat.findByIdAndUpdate(seatDetails._id, {
                    status: 'Available'
                });

                // Restore venue available capacity
                let venueDetails = await venue.findById(seatDetails.venueId);

                if (venueDetails) {
                    let newCapacity = venueDetails.availableCapacity + 1;

                    await venue.findByIdAndUpdate(venueDetails._id, {
                        availableCapacity: newCapacity
                    });
                }
            }

            // Find ticket
            let ticketDetails = await ticket.findById(bookingDetails.ticketId);

            if (ticketDetails) {
                // Restore ticket quantity
                let newQuantity = ticketDetails.availableQuantity + 1;

                await ticket.findByIdAndUpdate(ticketDetails._id, {
                    availableQuantity: newQuantity,
                    status: 'Available'
                });
            }

            // Update booking status
            await booking.findByIdAndUpdate(bookingId, {
                status: 'Cancelled',
                paymentStatus: 'Refunded'
            });

            return "Booking has been cancelled successfully.";

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to cancel booking.");
        }
    },
    //change seating also 5 days before conference and on vacant seats
    async changeSeat(bookingId, userEmail, newSeatNumber) {
        // Find user
        try {
            let userDetails = await user.findOne({
                email: userEmail
            });
            if (!userDetails) {
                return "User not found.";
            }
            // Find booking
            let bookingDetails = await booking.findById(bookingId);

            if (!bookingDetails) {
                return "Booking not found.";
            }

            // Check booking belongs to user
            if (bookingDetails.userId.toString() !== userDetails._id.toString()) {
                return "This booking does not belong to you.";
            }

            // Check booking status
            if (bookingDetails.status !== 'Confirmed') {
                return "Only confirmed bookings can change seats.";
            }

            // Find conference
            let conferenceDetails = await conference.findById(
                bookingDetails.conferenceId
            );

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Check days before conference
            let daysLeft = await db.daysBeforeConference(
                conferenceDetails.title
            );

            if (typeof daysLeft !== 'number') {
                return daysLeft;
            }

            if (daysLeft <= 5) {
                return "You can only change your seat more than 5 days before the conference.";
            }

            // Find current seat
            let currentSeat = await seat.findById(bookingDetails.seatId);

            if (!currentSeat) {
                return "Current seat not found.";
            }
            // Find new seat
            let newSeat = await seat.findOne({
                seatNumber: newSeatNumber,
                conferenceId: bookingDetails.conferenceId,
                status: 'Available'
            });

            if (!newSeat) {
                return "New seat is unavailable or does not belong to this conference.";
            }
            // Check same seat category
            if (newSeat.seatingCategory !== currentSeat.seatingCategory) {
                return "You can only change to a seat of the same category.";
            }

            // Change old seat to Available
            await seat.findByIdAndUpdate(currentSeat._id, {
                status: 'Available'
            });

            // Change new seat to Booked
            await seat.findByIdAndUpdate(newSeat._id, {
                status: 'Booked'
            });

            // Update booking with new seat
            await booking.findByIdAndUpdate(bookingId, {
                seatId: newSeat._id
            });

            return `Your seat has been changed from ${currentSeat.seatNumber} to ${newSeat.seatNumber}.`;
        }

        catch (e) {
            console.log(e.message);
            throw new Error("Unable to change seat.");
        }
    },
    //view schedule for user
    async viewConferenceTimetable(conferenceName, selectedDate) {
        try {

            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(conferenceName, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find sessions for selected date
            let results = await session.find({
                conferenceId: conferenceDetails._id,
                date: new Date(selectedDate)
            })
                .populate('venueId', 'name');

            if (results.length === 0) {
                return "No sessions found for this date.";
            }

            // Sort sessions by start time
            results.sort(function (a, b) {
                return a.startTime.localeCompare(b.startTime); //-1 if sorted before, 1 if sorted after, 0 if equal
            });
            
            return results;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to retrieve conference timetable.");
        }
    },
    //view total number of people coming for specific conference
    async viewTotalAttendees(conferenceName) {
        try {
            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(conferenceName, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Count confirmed bookings

            let results = await booking.find({
                conferenceId: conferenceDetails._id,
                status: 'Confirmed',
                paymentStatus: 'Paid'
            });
            let totalAttendees = results.length;

            return {
                conference: conferenceDetails.title,
                totalAttendees: totalAttendees
            };

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to retrieve total attendees.");
        }
    },
    //Give feedback
    async giveFeedback(conferenceName, rating, review, userEmail) {
        try {
            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(conferenceName, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            // Find user
            let userDetails = await user.findOne({
                email: userEmail
            });

            if (!userDetails) {
                return "User not found.";
            }

            // Check if user has attended the conference
            let bookingDetails = await booking.findOne({
                userId: userDetails._id,
                conferenceId: conferenceDetails._id,
                status: 'Confirmed'
            });

            if (!bookingDetails) {
                return "You must have a confirmed booking to give feedback.";
            }

            // Check if user has already submitted feedback
            let existingFeedback = await feedback.findOne({
                userId: userDetails._id,
                conferenceId: conferenceDetails._id
            });

            if (existingFeedback) {
                return "You have already submitted feedback.";
            }

            // Add feedback
            await feedback.create({
                userId: userDetails._id,
                conferenceId: conferenceDetails._id,
                rating: rating,
                review: review
            });
            // Find all feedback for this conference
            let results = await feedback.find({
                conferenceId: conferenceDetails._id
            });

            // Calculate total rating
            let totalRating = 0;

            for (let i = 0; i < results.length; i++) {
                totalRating += results[i].rating;
            }

            // Calculate average rating
            let averageRating = totalRating / results.length;
            //Convert to 1 dp 
            averageRating = Number(averageRating.toFixed(1));

            // Update conference average rating
            await conference.findByIdAndUpdate(conferenceDetails._id, {
                AvgRating: averageRating
            });

            return `Thank you ${userDetails.name} for your feedback!`;

        } catch (e) {
            console.log(e.message);
            throw new Error("Unable to submit feedback.");
        }
    },
    async showAvgRating(conferenceName) {
        try {
            // Find conference
            let conferenceDetails = await conference.findOne({
                title: new RegExp(conferenceName, 'i')
            });

            if (!conferenceDetails) {
                return "Conference not found.";
            }

            let rating = conferenceDetails.AvgRating || 0;

            return `Average rating for ${conferenceDetails.title}: ${rating}/5`;

        }
        catch (e) {
            console.log(e.message);
            throw new Error("Unable to display average rating.");
        }
    },

}
module.exports = db;