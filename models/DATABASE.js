const mongoose = require("mongoose");

/**
 * Ticket schema for MongoDB on user reports.
 * @param {String} username Discord username for ticket creation.
 * @param {String} poster 
 * @param {Date} date
 * @param {String} category
 * @param {String} reason
 * @param {Number} id
 * @param {String} _threadID
 */
const ticket = new mongoose.Schema({
    /** Testing */
    username: String,
    poster: String,
    date: Date,
    category: String,
    reason: String,
    id: Number,
    threadID: String
});

const config = new mongoose.Schema({
    ticketLogs: String //weird number issues
});

const staffLogs = new mongoose.Schema({
    id: Number,
    warningCount: Number,
    reasons: [String]
});

const mainSchema = new mongoose.Schema({
    tickets: [ticket],
    config: config,
    staffLogs: [staffLogs]
});

module.exports = {
    mainSchema: mongoose.model("MSRP_info", mainSchema),
    ticket: ticket
};