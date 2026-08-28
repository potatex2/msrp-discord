const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, ThreadAutoArchiveDuration, ChannelType, EmbedBuilder } = require('discord.js');
const { mainSchema } = require("../../models/DATABASE.js");

module.exports = {
    /** NOTE TO SELF: make this whole thing into a button instead. format to embed, then send it in the tickets channel. */
	data: new SlashCommandBuilder()
    .setName("ticket")
    .setDescription("Ticket system (Embed menu overhaul soon)")
    .addStringOption((category) => category.setName("category").setDescription("What should your ticket be categorized as?").setRequired(true)
        .addChoices(
            {name: "General Support", value: "general"},
            {name: "Reports", value: "report"},
            {name: "Internal Affairs", value: "game-staff"},
            {name: "Administration", value: "server-staff"},
            {name: "Partnerships", value: "partner"}
        ))
    .addStringOption((reason) => reason.setName("reason").setDescription("The reason for your ticket. Put basic details only; follow up in the thread.").setRequired(true))
    .addStringOption((option) => option.setName("ingame-user").setDescription("IN-GAME username this ticket is being made on. (NOT FOR \"Administration\".)").setRequired(false))
    .addUserOption((option2) => option2.setName("server-user").setDescription("The DISCORD user that this ticket is being made on. (GENERAL/SERVER STAFF REPORTS)").setRequired(false))
    .setDefaultMemberPermissions(PermissionFlagsBits.UseApplicationCommands), // for general usage.
    /**
     * @param {import("discord.js").ChatInputCommandInteraction} interaction 
     */
    async execute(interaction) {
        await interaction.deferReply();
        let data = await mainSchema.findOne();

        const category = interaction.options.getString("category");
        const reason = interaction.options.getString("reason");
        const user = interaction.options.getString("ingame-user");
        const serverUser = interaction.options.getUser("server-user");

        if (reason) {
            //Fallback checks.
            try {
                switch(category) {
                case "report":
                    if (user == null && serverUser == null) {
                        await interaction.editReply({content: `\`Please specify an in-game username or Discord user to report.\``, flags: MessageFlags.Ephemeral});
                        throw "Missing fields";
                    }
                case "game-staff":
                    if (user == null) {
                        await interaction.editReply({content: `\`Please specify an in-game username to report.\``, flags: MessageFlags.Ephemeral});
                        throw "Missing fields";
                    }
                case "server-staff":
                    if (serverUser == null) {
                        await interaction.editReply({content: `\`Please specify a Discord staff member to report.\``, flags: MessageFlags.Ephemeral});
                        throw "Missing fields";
                    }
                }
            } catch(eeroo) {
                if (eeroo === "Missing fields") return;
                else throw eeroo;
            }
            let _threadId;
            await interaction.channel.threads.create({
                name: serverUser?.username ?? interaction.user.username,
                autoArchiveDuration: ThreadAutoArchiveDuration.OneWeek,
                type: ChannelType.PrivateThread,
                reason: `Ticket filed with type: \`${category}\`.`,
            }).then((thread) => {
                _threadId = String(thread.id);
                let append;
                switch(category) {
                    case "general":
                        append = `**Reason:** \`${reason}\``;
                        break;
                    case "report":
                        append = `**Offender:** <@${user ?? serverUser.id}>\nReason: \`${reason}\``;
                        break;
                    case "game-staff":
                        append = `**Staff IGN:** \`${user}\`\nReason: \`${reason}\``;
                        break;
                    case "server-staff":
                        append = `**Reported Alumni:** ${serverUser.username} | <@${serverUser.id}>\nReason: \`${reason}\``;
                        break;
                    case "partner":
                        append = `**Partnership Details:** \`${reason}\``
                        break;
                }

                thread.send(`\`${category}\` ticket appended to database with **reference number: ${interaction.id}**\nPoster: <@${interaction.user.id}>\nDate: ${new Date(Date.now()).toString()}\n${append}`);
            });
            setTimeout(() => {}, 50);
            const toPush = {
                username: serverUser?.username ?? interaction.user.username,
                poster: `${interaction.user.username} | (${interaction.user.globalName})`,
                date: Date.now(),
                category: category,
                reason: reason,
                id: interaction.id,
                threadID: _threadId
            };
            data.tickets.push(toPush);
            await data.save().then(() => {
                interaction.editReply({content: `Created ticket thread on: \`${serverUser?.username ?? interaction.user.username}\`.`});
                interaction.client.channels.cache.get(data.config.ticketLogs).send(`**New \`${category}\`ticket created** for *${serverUser?.username ?? interaction.user.username}* | \`${interaction.id}\``);
            });
        }
    },
};