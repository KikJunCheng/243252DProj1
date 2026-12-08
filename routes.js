const express = require('express');
const router = express.Router();
const db = require("./services/dbservice.js");

db.connect()
    .then(function (response) {
        console.log(response);
    })
    .catch(function (error) {
        console.log(error.message);
    });

module.exports = router;
router.use(express.urlencoded({
    extended: true
}));

// conference management
router.get('/api/conferences/searchByLanguage', function (req, res) {

    let conditions = {};

    if (req.query.language) {
        conditions.language = new RegExp(req.query.language, 'i');
    }

    db.searchByLanguage(conditions)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });

});
router.get('/api/conferences/searchByVenue', function (req, res) {

    let venuePostalCode = req.query.postalCode;

    db.searchConferenceByVenue(venuePostalCode)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });

});



//conference management

router.post('/api/conferences/add', function (req, res) {

    let title = req.body.title;
    let startDate = req.body.startDate;
    let startTime = req.body.startTime;
    let endDate = req.body.endDate;
    let endTime = req.body.endTime;
    let language = req.body.language;
    let status = req.body.status;

    db.addConference(title, startDate, startTime, endDate, endTime, language, status)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });

});

// Update conference
router.put('/api/conferences/updateConferenceById', function (req, res) {

    let id = req.body.id;

    let updates = {
        title: req.body.title,
        start: {
            date: req.body.startDate,
            time: req.body.startTime
        },
        end: {
            date: req.body.endDate,
            time: req.body.endTime
        },
        speakers: req.body.speakers,
        language: req.body.language,
        venues: req.body.venues,
        status: req.body.status,
        AvgRating: req.body.AvgRating
    };

    db.updateConferenceById(id, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete conference
router.delete('/api/conferences/deleteConferenceById', function (req, res) {
    let conferenceId = req.body.conferenceId;

    db.deleteConferenceById(conferenceId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});

//speaker management 
router.post('/api/speakers/add', function (req, res) {

    let name = req.body.name;
    let role = req.body.role;
    let church = req.body.church;
    let country = req.body.country;
    let email = req.body.email;

    db.addSpeaker(name, role, church, country, email)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });

});
//update speaker
router.put('/api/speakers/updateSpeakerById', function (req, res) {

    let speakerId = req.body.speakerId;

    let updates = {
        name: req.body.name,
        role: req.body.role,
        church: req.body.church,
        country: req.body.country,
        email: req.body.email
    };

    db.updateSpeakerById(speakerId, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete speaker
router.delete('/api/speakers/deleteSpeakerById', function (req, res) {
    let speakerId = req.body.speakerId;

    db.deleteSpeakerById(speakerId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});

//assign speaker

router.put('/api/conferences/assignSpeakerToConference/:title', function (req, res) {
    let conferenceTitle = req.params.title;
    let speakerId = req.body.speakerId;

    db.assignSpeakerToConference(conferenceTitle, speakerId)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});

router.post('/api/conferences/search/bySessionTitle', function (req, res) {
    let title = req.body.title;

    db.searchConferenceBySessionTitle(title)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
router.get('/api/conferences/daysBefore/:title', function (req, res) {
    let title = req.params.title;

    db.daysBeforeConference(title)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
//assign venue to conference
router.put('/api/conferences/assignConferenceAVenue/:title', function (req, res) {
    let title = req.params.title;
    let venueId = req.body.venueId;

    db.assignConferenceAVenue(title, venueId)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});

//venue management
//add venue
router.post('/api/venues/add', function (req, res) {

    let name = req.body.name;
    let address = req.body.address;
    let postalCode = req.body.postalCode;
    let capacity = req.body.capacity;
    let facilities = req.body.facilities;
    let availableCapacity = req.body.availableCapacity;

    db.addVenue(name, address, postalCode, capacity, facilities,availableCapacity)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });

});
//update venue
router.put('/api/venues/updateVenueById', function (req, res) {

    let venueId = req.body.venueId;

    let updates = {
        name: req.body.name,
        address: req.body.address,
        postalCode: req.body.postalCode,
        capacity: req.body.capacity,
        facilities: req.body.facilities
    };

    db.updateVenueById(venueId, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete venue
router.delete('/api/venues/deleteVenueById', function (req, res) {
    let venueId = req.body.venueId;

    db.deleteVenueById(venueId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//Session management 
router.post('/api/sessions/add', function (req, res) {

    let title = req.body.title;
    let description = req.body.description;

    let date = req.body.date;
    let startTime = req.body.startTime;
    let endTime = req.body.endTime;

    // let bibleReferences = req.body.bibleReferences;

    db.addSession(title, description, date, startTime, endTime)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
//update session
router.put('/api/sessions/updateSessionById', function (req, res) {

    let sessionId = req.body.sessionId;

    let updates = {
        conferenceId: req.body.conferenceId,
        title: req.body.title,
        description: req.body.description,
        speakerId: req.body.speakerId,
        date: req.body.date,
        startTime: req.body.startTime,
        endTime: req.body.endTime,
        venueId: req.body.venueId,
        room: req.body.room
    };

    db.updateSessionById(sessionId, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete session
router.delete('/api/sessions/deleteSessionById', function (req, res) {
    let sessionId = req.body.sessionId;

    db.deleteSessionById(sessionId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//Assign Session 
router.put('/api/sessions/setVenueAndConference/:title', function (req, res) {
    let title = req.params.title;
    let data = req.body;

    db.setVenueAndConferenceToSession(
        title,
        data.conferenceId,
        data.venueId,
        data.room
    )
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
//assign speaker to session 
router.put('/api/sessions/assignSpeaker/:id', function (req, res) {
    let sessionId = req.params.id;
    let speakerId = req.body.speakerId;

    db.assignSpeakerToSession(sessionId, speakerId)
        .then(function (response) {
            res.status(200).json({ message: response });
        })
        .catch(function (error) {
            res.status(500).json({ message: error.message });
        });
});
//Add Ticket
router.post('/api/tickets/add', function (req, res) {
    let passType = req.body.passType;
    let seatType = req.body.seatType;
    let earlyBirdPrice = req.body.earlyBirdPrice;
    let earlyBirdStart = req.body.earlyBirdStart;
    let earlyBirdEnd = req.body.earlyBirdEnd;
    let regularPrice = req.body.regularPrice;
    let regularStart = req.body.regularStart;
    let regularEnd = req.body.regularEnd;
    let latePrice = req.body.latePrice;
    let lateStart = req.body.lateStart;
    let lateEnd = req.body.lateEnd;
    let totalQuantity = req.body.totalQuantity;
    let description = req.body.description;
    let status = req.body.status;
    let availableQuantity = req.body.availableQuantity;

    db.addTicket(passType, seatType, earlyBirdPrice, earlyBirdStart, earlyBirdEnd, regularPrice, regularStart, regularEnd, latePrice, lateStart, lateEnd, totalQuantity, description, status,availableQuantity)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});

//Assign TIcket to conference
router.put('/api/tickets/assignTicketToConference/:id', function (req, res) {

    let ticketId = req.params.id;
    let conferenceId = req.body.conferenceId;

    db.assignTicketToConference(ticketId, conferenceId)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});

//Add Seat
router.post('/api/seats/add', function (req, res) {

    let seatNumber = req.body.seatNumber;
    let seatingCategory = req.body.seatingCategory;
    let status = req.body.status;

    console.log(seatNumber, seatingCategory, status);

    db.addSeat(seatNumber, seatingCategory, status)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
//update Seat
router.put('/api/seats/updateSeatById', function (req, res) {

    let seatId = req.body.seatId;

    let updates = {
        conferenceId: req.body.conferenceId,
        venueId: req.body.venueId,
        seatNumber: req.body.seatNumber,
        seatingCategory: req.body.seatingCategory,
        status: req.body.status
    };

    db.updateSeatById(seatId, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete Seat
router.delete('/api/seats/deleteSeatById', function (req, res) {
    let seatId = req.body.seatId;

    db.deleteSeatById(seatId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});


//assign seat to conference and venue
router.put('/api/seats/assignSeat/:id', function (req, res) {

    let seatId = req.params.id;
    let conferenceId = req.body.conferenceId;
    let venueId = req.body.venueId;

    db.assignSeatToConferenceAndVenue(seatId, conferenceId, venueId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//add user
router.post('/api/users/register', function (req, res) {

    let name = req.body.name;
    let email = req.body.email;
    let password = req.body.password;
    let contactNumber = req.body.contactNumber;
    let isMember = req.body.isMember;

    db.addUser(name, email, password, contactNumber, isMember)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });

});
//update user
router.put('/api/users/updateUserByEmail', function (req, res) {

    let email = req.body.email;

    let updates = {
        name: req.body.name,
        password: req.body.password,
        contactNumber: req.body.contactNumber,
        isMember: req.body.isMember
    };

    db.updateUserByEmail(email, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete user
router.delete('/api/users/deleteUserByEmail', function (req, res) {
    let email = req.body.email;

    db.deleteUserByEmail(email)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//buy ticket and seat
router.post('/api/bookings/buyTicketAndSeat', function (req, res) {

    let conferenceName = req.body.conferenceName;
    let passType = req.body.passType;
    let seatNo = req.body.seatNo;
    let userEmail = req.body.userEmail;

    db.buyTicketAndSeat(conferenceName, passType, seatNo, userEmail)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });

});
//update ticket 
router.put('/api/tickets/updateTicketById', function (req, res) {

    let ticketId = req.body.ticketId;

    let updates = {
        conferenceId: req.body.conferenceId,
        passType: req.body.passType,
        seatType: req.body.seatType,

        pricing: {
            earlyBird: {
                price: req.body.earlyBirdPrice,
                startDate: req.body.earlyBirdStart,
                endDate: req.body.earlyBirdEnd
            },
            regular: {
                price: req.body.regularPrice,
                startDate: req.body.regularStart,
                endDate: req.body.regularEnd
            },
            lateRegistration: {
                price: req.body.latePrice,
                startDate: req.body.lateStart,
                endDate: req.body.lateEnd
            }
        },

        totalQuantity: req.body.totalQuantity,
        description: req.body.description,
        status: req.body.status
    };

    db.updateTicketById(ticketId, updates)
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });
});
//delete ticket
router.delete('/api/tickets/deleteTicketById', function (req, res) {
    let ticketId = req.body.ticketId;

    db.deleteTicketById(ticketId)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//Auto update ticket status
router.put('/api/tickets/updateTicketStatusByDate', function (req, res) {

    db.updateTicketStatusByDate()
        .then(function (response) {
            res.status(200).json({
                message: response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                message: error.message
            });
        });

});

//timetable view
router.get('/api/conferences/timetable/:conferenceName', function (req, res) {

    let conferenceName = req.params.conferenceName;
    let selectedDate = req.query.date;

    db.viewConferenceTimetable(conferenceName, selectedDate)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });

});
//total visitor
router.get('/api/conferences/totalAttendees/:conferenceName', function (req, res) {

    let conferenceName = req.params.conferenceName;

    db.viewTotalAttendees(conferenceName)
        .then(function (response) {
            res.status(200).json(response);
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });

});
//cancel booking
router.post('/api/bookings/cancelBooking', function (req, res) {
    let bookingId = req.body.bookingId;
    let userEmail = req.body.userEmail;

    db.cancelBooking(bookingId, userEmail)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//change seat
router.put('/api/bookings/changeSeat', function (req, res) {
    let bookingId = req.body.bookingId;
    let userEmail = req.body.userEmail;
    let newSeatNumber = req.body.newSeatNumber;

    db.changeSeat(bookingId, userEmail, newSeatNumber)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});
//feedback 
router.post('/api/feedbacks/giveFeedback', function (req, res) {
    let conferenceName = req.body.conferenceName;
    let rating = req.body.rating;
    let review = req.body.review;
    let userEmail = req.body.userEmail;

    db.giveFeedback(conferenceName, rating, review, userEmail)
        .then(function (response) {
            res.status(200).json({ "message": response });
        })
        .catch(function (error) {
            res.status(500).json({ "message": error.message });
        });
});
//show average rating for conference
router.get('/api/conferences/showAvgRating/:conferenceName', function (req, res) {
    let conferenceName = req.params.conferenceName;

    db.showAvgRating(conferenceName)
        .then(function (response) {
            res.status(200).json({
                "message": response
            });
        })
        .catch(function (error) {
            res.status(500).json({
                "message": error.message
            });
        });
});