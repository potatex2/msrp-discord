/** **RELEASE TO ALL SERVERS FOR TESTING?** */
const GLOBAL_RELEASE = true;

const dev_status = "development";
// miscellaneous

/**
 * Takes time in ms and formats into time elapsed syntax.
 * @param {import("discord.js").Client} client 
 * @returns Formatted string
 */
function Uptime(client) {
    const clientTime = client.uptime;
    if (typeof clientTime !== "number" || clientTime === undefined) throw "Wrong formats or whatever...";
    let seconds = Math.floor(clientTime / 1000);
    let minutes = Math.floor(seconds / 60);
    let hours = Math.floor(minutes / 60);

    seconds %= 60;
    minutes %= 60;
    // Hours can exceed 24 in an elapsed time format

    // Pad with leading zeros if necessary
    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(seconds).padStart(2, '0');

    return `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

/** @import { mainSchema } from "./models/DATABASE.js"  */
/** 
 * Temporary parsing for ticket info.
 * @param {mainSchema} data Payload for index returned.
 * @returns String representation of the payload.
 */
function parseTicket(data) {
    return `\nCategory: \`${data.category}\`\n*Poster:* ${data.poster}\n*Date Created:* ${data.date}\n*Rationale:* \`${data.reason}\`\n\n-# Ticket ID: ${data.id}`;
}

/*
function Calculate_Levels() {
    let painArray = [];
    let xp_val = 0;
    while (xp_val < 100) {
        painArray[xp_val] = (125*xp_val^2) + 200;
    }
    return painArray;
}
*/

module.exports = {
    global: GLOBAL_RELEASE,
    Uptime: Uptime,
    dev_status: dev_status,
    parseTicket: parseTicket
}