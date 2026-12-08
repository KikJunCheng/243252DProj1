k# WAD Project
Name: KIK JUN CHENG <br>
Module Group: L2 <br>
<br> 
## Project Title
<h1> ELEVATE</h1>
 CHURCH CONFERENCE PLATFORM
 <br>
Discover Christian conferences and grow in faith!

<br> 

# Key Features
All Features

## 1. Conference Management
- **Create Conferences:** Administrators can create new conferences with details such as title, dates, language and venue information.
- **Update Conferences:** Administrators can modify existing conference details.
- **Delete Conferences:** Administrators can remove conferences from the system.
- **Search by Language:** Users can search for conferences based on their preferred language.
- **Search by Venue Postal Code:** Users can find conferences based on the postal code of their venue.
- **Search by Session Title:** Users can discover conferences by searching for specific session titles.
- **Assign Speakers:** Administrators can assign speakers to conferences.
- **Assign Venues:** Administrators can assign venues to conferences.
- **View Countdown:** Users can check the number of days remaining before a conference begins.

## 2. Speaker Management
- **Add Speakers:** Administrators can register new speakers with their relevant information.
- **Update Speaker Information:** Administrators can modify existing speaker details.
- **Delete Speakers:** Administrators can remove speakers from the system.
- **Assign Speakers to Conferences:** Administrators can associate speakers with their respective conferences.

## 3. Venue Management
- **Add Venues:** Administrators can register new conference venues.
- **Update Venue Information:** Administrators can modify venue details, including name, address, postal code, capacity and facilities.
- **Delete Venues:** Administrators can remove venues from the system.

## 4. Session and Schedule Management
- **Create Sessions:** Administrators can create sessions with details such as title, description, date and time.
- **Update Sessions:** Administrators can modify existing session information.
- **Delete Sessions:** Administrators can remove sessions.
- **Assign Sessions to Conferences:** Administrators can associate sessions with their respective conferences and venues.
- **Assign Speakers to Sessions:** Administrators can assign speakers to individual sessions.
- **View Conference Schedule:** Users can view conference schedules by date, with sessions arranged in chronological order.

## 5. Ticket Management
- **Create Tickets:** Administrators can create tickets for different conferences.
- **Update Ticket Details:** Administrators can modify ticket information and pricing.
- **Delete Tickets:** Administrators can remove tickets from the system.
- **Assign Tickets to Conferences:** Administrators can associate tickets with their respective conferences.
- **Multiple Seating Categories:** The system supports Standard and VIP ticket categories.
- **Flexible Pricing Periods:** The system supports three pricing periods:
  - Early Bird
  - Regular
  - Late Registration
- **Automatic Ticket Status Updates:** The system updates ticket availability and sold-out status based on remaining ticket quantities and conference dates.

## 6. Seat Management
- **Add Seats:** Administrators can create new seats for conference venues.
- **Update Seat Information:** Administrators can modify seat details.
- **Delete Seats:** Administrators can remove seats from the system.
- **Assign Seats:** Administrators can associate seats with specific conferences and venues.
- **Automatic Seat Status Updates:** The system updates seat availability when a booking is made.

## 7. User Management
- **User Registration:** Users can register for a new account.
- **Update User Account:** Users can modify their own account information.
- **Administrative Account Management:** Administrators can update user account information.
- **Delete User Account:** Both administrators and users can delete user accounts.

## 8. Booking Management
- **Select Tickets:** Users can select ticket types based on conference availability.
- **Choose Preferred Seats:** Users can select available seats according to their preferences.
- **Membership Discount:** Members receive a 10% discount on eligible ticket purchases.
- **Automatic Booking Generation:** The system generates a booking record after a successful booking.
- **Change Booked Seats:** Users can change their booked seats, provided the request is made more than 5 days before the conference.
- **Cancel Bookings:** Users can cancel their existing bookings.

## 9. Feedback and Rating Management
- **Submit Ratings:** Users can rate conferences they have attended.
- **Submit Reviews:** Users can provide written feedback about specific conferences.
- **View Average Ratings:** The system calculates and displays the average rating for each conference based on submitted feedback.


# API Documentation

This section documents all 39 API routes developed for the Conference Management System, including their HTTP methods and purposes.

## 1. Conference Management

Handles the core conference records that everything else (venues, speakers, sessions, tickets, seats) links back to.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 1 | Add Conference | POST | Creates a new conference. Request body holds details such as title, language, description, start date and end date. Returns "Conference Name" has been added. |
| 2 | Update Conference By ID | PUT | Modifies an existing conference identified by its ID. Request body holds the fields to change. Returns conference has been updated successfully. |
| 3 | Delete Conference By ID | DELETE | Removes the conference with the given ID. Return Conference is deleted |
| 4 | Search Conference By Language | GET | Returns all conferences conducted in the given language (e.g. `English`), passed as a query parameter. |
| 5 | Get Days Before Conference By Title | GET | Finds a conference by title and returns the number of days between today and its start date.
| 6 | Find Conference By Session Title | POST | Takes a session title in the request body and returns the conference that session belongs to. |
| 7 | Search Conference By Venue's Postal Code | GET | Returns conferences held at venues matching the given postal code. Requires conferences to be linked to venues first (see No. 12). |
| 8 | Show Average Rating By Conference Name | GET | Calculates and returns the average of all feedback ratings submitted for the named conference (see No. 37). Returns 0/5 for rating if no feedback exists yet. |

## 2. Venue Management

Manages the physical locations where conferences and sessions take place.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 9 | Add Venue | POST | Creates a new venue. Request body holds details such as name, address, postal code and capacity. |
| 10 | Update Venue By ID | PUT | Updates the details of an existing venue identified by its ID. |
| 11 | Delete Venue By ID | DELETE | Removes the venue with the given ID. |
| 12 | Assign Venue To Conference | PUT | Links an existing venue to an existing conference, using the venue ID and conference ID.

## 3. Speaker Management

Manages the people presenting at conferences.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 13 | Add Speaker | POST | Creates a new speaker. Request body holds details such as name, bio, email and area of expertise. |
| 14 | Update Speaker By ID | PUT | Updates the profile details of the speaker with the given ID. |
| 15 | Delete Speaker By ID | DELETE | Removes the speaker with the given ID. |
| 16 | Assign Speaker To Conference By ID | PUT | Links an existing speaker to an existing conference, using the speaker ID and conference ID. |

## 4. Session and Schedule Management

Manages the individual talks or workshops within a conference and builds the conference timetable.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 17 | Add Session | POST | Creates a new session. Request body holds details such as title, date, start time, end time and description. |
| 18 | Update Session By ID | PUT | Updates the details of the session with the given ID, such as title or timing. |
| 19 | Delete Session By ID | DELETE | Removes the session with the given ID from the schedule. |
| 20 | Assign Venue and Conference To Session | PUT | Places a session in a specific venue and under a specific conference, using the session ID, venue ID and conference ID. |
| 21 | Assign Speaker To Session By IDs | PUT | Assigns a speaker to run a session, using the speaker ID and session ID. |
| 22 | Get Conference Schedule By Conference Name and Date | GET | Returns all sessions for the named conference on the given date, ordered by time, with their venues and speakers. This is the day-by-day agenda view. |

## 5. Ticket Management

Defines the ticket types and availability for each conference.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 23 | Add Ticket | POST | Creates a new ticket type. Request body holds details such as ticket type (e.g. Standard, VIP), price, quantity and status. |
| 24 | Update Ticket By ID | PUT | Updates the details of the ticket with the given ID, such as price or quantity. |
| 25 | Delete Ticket By ID | DELETE | Removes the ticket with the given ID. |
| 26 | Assign Ticket To Conference By ID | PUT | Links an existing ticket to an existing conference, using the ticket ID and conference ID. |
| 27 | Update Ticket Status By Date | PUT | Updates ticket status (e.g. Available, Expired, Closed) based on a given date. For example, tickets for conferences that have passed are marked as unavailable. |

## 6. Seat Management

Manages the individual seats that attendees can book.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 28 | Add Seat | POST | Creates a new seat. Request body holds details such as seat number, row or section, and availability status. |
| 29 | Update Seat By ID | PUT | Updates the details of the seat with the given ID, such as its number or availability. |
| 30 | Delete Seat By ID | DELETE | Removes the seat with the given ID. |
| 31 | Assign Seat To Conference and Venue By IDs | PUT | Links a seat to a specific conference and venue, using the seat ID, conference ID and venue ID. This defines the seating layout for that event. |

## 7. User Management

Manages attendee accounts. The email address acts as the unique identifier.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 32 | Add User | POST | Registers a new user. Request body holds details such as name, email and phone number. Rejects duplicate emails. |
| 33 | Update User By Email | PUT | Updates the profile details of the user identified by their email address. |
| 34 | Delete User By Email | DELETE | Removes the user account identified by their email address. |

## 8. Booking and Feedback Management

Handles the attendee-facing actions: purchasing, cancelling, changing seats and reviewing.

| No. | API Route / Function | HTTP Method | Explanation |
|---|---|---|---|
| 35 | Buy Ticket and Book Seat | POST | Creates a booking by combining a user, ticket and seat in one action. Checks that the ticket and seat are available, then marks the seat as booked and reduces ticket availabile quantity and venue available quantity. |
| 36 | Total Attendees By Conference Name | GET | Returns the number of confirmed bookings for the named conference. |
| 37 | Give Feedback By Conference Name, Rating, Review and User Email | POST | Lets a user submit a rating (e.g. 1 to 5) and a written review for a conference. The user is identified by email. Ideally only users who booked the conference can submit. |
| 38 | Cancel Booking By ID and User Email | POST | Cancels the booking with the given ID after verifying it belongs to the given user. The seat is released and ticket availability and venue availability is restored. |
| 39 | Change Seat By ID, User Email and New Seat Number | PUT | Moves an existing booking to a different seat. Verifies the booking belongs to the user and that the new seat type matches with the old seat type,and the booking status is already confirmed. It then frees the old seat and books the new one. |


<br>
# External APIs

External API

### 1. OneMap API
**Purpose:** Conference Location and Navigation

OneMap API, developed by the Singapore Land Authority (SLA), will be integrated to help users locate conference venues and navigate to their destinations.

Key functionalities:
- Display conference venue locations on an interactive map.
- Search for venue addresses and retrieve their geographical coordinates.
- Provide navigation routes to conference venues.
- Support different transportation methods, including walking, driving and public transport.

**Benefit:** Users can easily identify where conferences are held and plan their journeys to the venues.

Documentation: https://www.onemap.gov.sg/apidocs

### 2. API.Bible
**Purpose:** Bible Verses and Sermon References

API.Bible will be integrated to provide users with access to Bible passages related to conference sermons.

Key functionalities:
- Retrieve Bible verses and passages using GET requests.
- Display relevant scripture passages based on sermon references.
- Allow users to read and familiarise themselves with the Bible passages before attending the conference.

**Benefit:** Users can prepare for upcoming sermons by reading the relevant Bible passages beforehand, allowing them to better understand the topics and messages shared during the conference.

Documentation: https://docs.api.bible/

# External Node.js Modules

The project will utilise the following additional Node.js modules to introduce useful functionalities beyond the standard Node.js modules covered in class.

### 1. QRCode (`qrcode`)
**Purpose:** Ticket QR Code Generation

The `qrcode` module will be used to generate unique QR codes for successfully booked conference tickets.

Key functionalities:
- Generate a unique QR code for each booking.
- Encode booking information or a unique booking reference into the QR code.
- Allow attendees to present their QR codes for ticket verification and scanning at the conference entrance.

**Benefit:** Simplifies ticket verification and reduces the need for manual checking of booking details.

NPM: https://www.npmjs.com/package/qrcode

### 2. Nodemailer (`nodemailer`)
**Purpose:** Automated Email Notifications

The `nodemailer` module will be used to send automated email notifications to registered attendees.

Key functionalities:
- Send booking confirmation emails after successful ticket purchases.
- Send reminders to attendees before their registered conference begins.
- Include relevant conference information such as the conference title, date, venue and booking details.

**Benefit:** Keeps attendees informed about their bookings and upcoming conferences while reducing the need for manual communication.

Documentation: https://nodemailer.com/

# References
1. https://www.elevatecollective.com/ --website refference
2. Ai for mock schema and referencing the schema and using Enum for defining constant values
3. Use W3School to learn learn how to use JavaScript's sort() method and localeCompare() method to arrange sessions according to their start time.
4. Postman API Documentation : https://kik-juncheng-s-team.docs.buildwithfern.com

:warning: This repository includes gitignore file which will not commit certain files or folders (especially node_modules folder) for a node.js project into the repository.  
**Please do not remove the .gitignore file as it will help to minimize the size of the project in the repository.** 
<br>
[^1]: Note that you can still change them at the later stage of the project if you find new APIs or node modules.
