const { Events } = require('discord.js');
const mongoose = require('mongoose');
// Runs once when onReady() called
module.exports = {
	name: Events.ClientReady,
	once: true,
	async execute(client) {
		console.log("###--- connecting to mongodb... again.");
		await mongoose.connect(process.env.MONGODB_URI).then(success => console.log("###### Successfully connected.")).catch((error) => {
			client.channels.cache.get("1531412023886483456").send("NOPE, fix the env again.");
			if (error.code === undefined) {
				console.error("------Possibly failed to connect to MongoDB.");
			}
			else {
				console.log(error);
			}
		});
		console.log(`Ready! Logged in as ${client.user.tag}`);
	},
};