const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
const path = require('node:path');
module.exports = {
	data: new SlashCommandBuilder()
    .setName("slime")
    .setDescription("Slimes the target user in the current channel.")
    .addUserOption((user) => user.setName("target").setDescription("Who shall be slimed?").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), //temp
    async execute(interaction) {
        await interaction.deferReply({flags: MessageFlags.Ephemeral});
        const target = interaction.options.getUser("target");
        await interaction.channel.send({content: `${target.displayName} has been slimed by ${interaction.user.username}.`})
        .then(_ => {
            interaction.editReply({content: `Slimed ${target}.`})
        });
    },
};