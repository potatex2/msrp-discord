// TEMPLATE FROM DISCORD.JS WEBSITE
`
GPT Info:
In discord.js, the interaction parameter is an instance of a class that inherits from the BaseInteraction class. 

The specific class depends on the type of interaction triggered: 
***Common Interaction Classes
ChatInputCommandInteraction: Used for standard slash commands.
`

const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');
module.exports = {
	data: new SlashCommandBuilder()
	.setName('timeout')
	.setDescription('SILENCE! (Times out a specified user.)')
	.addUserOption((option) => option.setName("who").setDescription("Target user to time out.").setRequired(true))
	.addIntegerOption((time) => time.setName("duration").setDescription("Length of time in seconds.").setRequired(true))
	.addStringOption((option) => option.setName("message").setDescription("Optional reason.").setRequired(false).setMaxLength(350))
	.setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
	async execute(interaction) {
		const user = interaction.options.getMember("who");
		const time = interaction.options.getInteger("duration");
		const reason = interaction.options.getString("message") ?? "No reason provided.";
		if (user.id === interaction.client.id) {
			interaction.reply({content: `Is there really a point in doing that? What did you think was going to happen?`, ephemeral: true});
			return;
		}
		await interaction.reply({content: `Timing out *${user.displayName}*`, ephemeral: true});
		await user.disableCommunicationUntil(Date.now() + (1000 * time), reason)
		.then(_ => interaction.editReply(`Timed out ${user.displayName} ${user.nickname ? `(${user.nickname})` : ""} for **${time}** seconds...\nReason: ${reason}\n-# *sent by* **${interaction.member.nickname}**`))
		.catch(error => {
			if (error.code === 50013) interaction.editReply(`**You cannot time this user out! [Higher Role Target]**`);
			else {
				interaction.editReply(`**Failed to time out user.** Details:\n\`\`\`txt\n${error}\n\`\`\``);
			}
			console.error("----- TIMEOUT COMMAND DUMP: -----\nExecuted by: "+ interaction.user.username + "\n" + error + "\n----- END OF DUMP -----");
		});
	},
};
