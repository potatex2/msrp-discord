const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, MessageFlags } = require('discord.js');
module.exports = {
	data: new SlashCommandBuilder()
    .setName("send")
    .setDescription("Sends a message to the specified channel.")
    .addStringOption((option) => option.setName("content").setDescription("Message content").setRequired(true))
    .addChannelOption((channel) => channel.setName("channel").setDescription("Target channel").addChannelTypes(ChannelType.GuildText).setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), //temp
    async execute(interaction) {
        await interaction.deferReply({flags: MessageFlags.Ephemeral});
        const content = interaction.options.getString("content");
        const channel = interaction.options.getChannel("channel") ?? interaction.channel;
        await channel.send({content: content})
        .then(_ => 
            interaction.editReply({content: `Sent \`${content}\` to channel: **${channel.name}**.`})
        ).catch((error) => interaction.reply({content: `You screwed up. **Error Logs:**\n ${error}`}));
    },
};