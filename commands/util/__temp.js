const { SlashCommandBuilder, PermissionFlagsBits, AttachmentBuilder, EmbedBuilder } = require('discord.js');
const { dev_status, Uptime } = require("../../GLOBALS.js");
const path = require('node:path');
module.exports = {
	data: new SlashCommandBuilder()
    .setName("botstatus")
    .setDescription("Shows bot development status, and how long Potate decides to keep the bot up outside development.")
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        //EmbedBuilder
        const iconImage = new AttachmentBuilder(path.join(__dirname, "../../assets/icon.png"), { name: "icon.png" });
        const embed = new EmbedBuilder()
        .setTitle("Notice")
        .setColor(0xff6beb)
        .setThumbnail("attachment://icon.png")
        .addFields(
            {name: "Notice", value: "Going 7 hours west for 4-5 days; I'm uploading the repo for the bot on GitHub if you want to send some ideas or outlines there.", inline: true},
            //{name: "Uptime", value: Uptime(interaction.client), inline: true},
            interaction.client.isReady() ? {name: "Dev Status:", value: dev_status, inline: false} : null
        )
        .setFooter({text: "🥔 Manifested through hyperfixation by PotateX2 🥔"}); //icon: ___
        if (interaction.user.id !== "427956597633974272") await interaction.reply({ content: "You're not Potate developing this, are you? Didn't think so." });
        else await interaction.reply({ embeds: [embed], files: [iconImage] });
    },
};