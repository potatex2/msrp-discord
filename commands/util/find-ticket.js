const { SlashCommandBuilder, PermissionFlagsBits, ActionRowBuilder, ButtonBuilder, EmbedBuilder } = require('discord.js');
const {mainSchema} = require("../../models/DATABASE.js");
const { parseTicket } = require("../../GLOBALS.js");
module.exports = {
	data: new SlashCommandBuilder()
    .setName("tickets")
    .setDescription("Find a ticket pertaining to a user or given ID.")
    .addSubcommand((group1) => 
        group1.setName("user").setDescription("Returns the list of tickets pertaining to a user.")
        .addUserOption((user) => user.setName("target").setDescription("The user to search tickets for.").setRequired(true))
    )
    .addSubcommand((group2) => 
        group2.setName("id").setDescription("Finds a ticket pertaining to a given ticket ID.")
        .addStringOption((ifIndex) => ifIndex.setName("index").setDescription("Ticket index to search for.").setRequired(true))
    )
    //make a third subcommand for a full list.
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), //temp
    /**
     * @param {import("discord.js").ChatInputCommandInteraction} interaction 
     */
    async execute(interaction) {
        await interaction.deferReply();
        const target = interaction.options.getUser("target");
        const index = Number(interaction.options.getString("index"));

        const e = new ButtonBuilder().setCustomId("test").setLabel("silly bozo").setStyle(3);
        const row = new ActionRowBuilder().addComponents(e);
        setTimeout(() => {}, 250);

        let data = await mainSchema.findOne();
        if (data == null) {
            interaction.editReply("**No tickets have been logged** against any members yet.");
            return;
        }
        setTimeout(() => {}, 100); //redundant?

        const embed = new EmbedBuilder().setColor(0xff6beb)
        if (target) {
            let test = await mainSchema.findOne({"tickets.username": target.username});
            console.log(test.tickets);
            var indexes = `## Username: ${data.username}\n`;
             
            for (i in data.tickets) { //better iteration: use mainSchema.findOne({ username: username });
                if (data.tickets[i].username === target.username) {
                    indexes += parseTicket(data.tickets[i], top) + "\n----------\n";
                }
            }
            interaction.editReply(indexes != "" ? indexes : "No tickets found for specified user.");
        }
        else if (index) {
            let test = await mainSchema.findOne({"tickets.id": index});
            const daytah = test.tickets[0];
            setTimeout(() => {}, 100);
            embed.setTitle(`Target: ${daytah.username}`)
            .addFields(
                {name: "Category", value: daytah.category, inline: true},
                {name: "Poster", value: daytah.poster, inline: true},
                {name: "Date Creation", value: String(daytah.date), inline: false},
                {name: "Reason", value: daytah.reason, inline: false},
            ).setFooter({text: `Ticket ${data.tickets[0].id}`});
            interaction.editReply({embeds: [embed], components: [row]});
        }
    },
};