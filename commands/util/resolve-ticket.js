const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, ThreadAutoArchiveDuration, ChannelType } = require('discord.js');
const {mainSchema} = require("../../models/DATABASE.js");
const { parseTicket } = require("../../GLOBALS.js");
module.exports = {
	data: new SlashCommandBuilder()
    .setName("resolve")
    .setDescription("Resolves a ticket (with its ID) from the database.")
    .addStringOption((id) => id.setName("id").setDescription("The ID of the ticket to resolve.").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), //temp
    /**
     * @param {import("discord.js").ChatInputCommandInteraction} interaction 
     */
    async execute(interaction) {
        await interaction.deferReply();
        const id = Number(interaction.options.getString("id"));

        let data = await mainSchema.findOne();
        if (data == null) {
            interaction.editReply("There are no tickets to resolve.");
            return;
        }


        if (id) {
            const remove = await mainSchema.findOne({"tickets.id": id});
            if (!remove) await interaction.editReply(`Ticket may already have been resolved or does not exist.`);
            console.log(remove);
            const thread = interaction.guild.channels.cache.get(remove.tickets[0].threadID);
            setTimeout(() => {}, 50); //necessary
            console.log(`${remove.tickets[0].threadID} | ${thread}`);
            if (thread && thread.isThread()) await thread.delete("Ticket resolved.");

            const res = await mainSchema.updateOne({"tickets.id": id}, {$pull: {tickets: {id: id}}});
            if (res.matchedCount === 0) {
                await interaction.editReply(`No ticket found with that ID.`);
                return;
            }
            if (res.modifiedCount === 0) {
                await interaction.editReply(`Could not remove ticket. Why? I don't know yet, tell Potate to check the logs.`);
                console.log(res);
                return;
            }
            await interaction.editReply(`Ticket \`${id}\` successfully resolved.`);
        }
    },
};