const { SlashCommandBuilder, PermissionFlagsBits, ChannelType, MessageFlags } = require('discord.js');
module.exports = {
	data: new SlashCommandBuilder()
	.setName('delete')
	.setDescription('Removes a set amount of messages, either general or by user.')
	.addIntegerOption((num) => num.setName("amount").setDescription("Length of time in seconds.").setRequired(true))
    .addChannelOption((target) => target.setName("channel").setDescription("Target channel to delete amount.").addChannelTypes(ChannelType.GuildText).setRequired(true))
    .addUserOption((person) => person.setName("who").setDescription("Target user to time out.").setRequired(false))
	.setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
	async execute(interaction) {
		await interaction.deferReply({flags: MessageFlags.Ephemeral});
		const amount = interaction.options.getInteger("amount");
        const channel = interaction.options.getChannel("channel");
        const user = interaction.options.getMember("who") ?? null;
		const messages = await channel.messages.fetch({ limit: amount });
        let filteredMessages;
        if (user) {
            filteredMessages = messages.filter(m => m.author.id === user.id && m.deletable);
        }
		
        await channel.bulkDelete(user ? filteredMessages : amount)
		await interaction.editReply({content: `Deleted **${amount}** messages${user ? ` from *${user.nickname}*` : "."}`})
        await interaction.channel.send(`Removed **${amount}** messages ${user ? "from " + user.displayName : ""}.`);
	},
};
