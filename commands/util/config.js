const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, ThreadAutoArchiveDuration, ChannelType } = require('discord.js');
const {mainSchema} = require("../../models/DATABASE.js");
module.exports = {
	data: new SlashCommandBuilder()
    .setName("config")
    .setDescription("Database usage for server options.")
    .addSubcommand((channels) => 
        channels.setName("channels").setDescription("Changes config channel preferences.")
        .addStringOption((setting) => setting.setName("option").setDescription("Which server setting/property should be modified?").setRequired(true)
            .addChoices(
                {name: "Ticket Logging", value: "logger"},
                // {name: }
            )
        )
        .addChannelOption((setChannel) => setChannel.setName("channel").setDescription("The channel to designate the selection to.").setRequired(true))
    )
    //.addStringOption((setting) => setting.setName("value").setDescription("The value to change into.").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator), //temp
    async execute(interaction) {
        await interaction.deferReply();
        let data = await mainSchema.findOne();

        // Channel subcommands.
        const option = interaction.options.getString("option") ?? undefined;
        const channel = interaction.options.getChannel("channel") ?? undefined;

        // Other variables soon.


        switch(option) {
            case "logger":
                data.config.ticketLogs = channel.id.toString();
                await data.save();
                interaction.editReply(`Ticket logging channel set to \`#${channel.name}\`.`);
            /*default:
                interaction.editReply("Invalid option specified. How did you even get to this error??");
                return;
            */
        }
    },
};