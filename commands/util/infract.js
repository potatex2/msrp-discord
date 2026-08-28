const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags, } = require('discord.js');
const { mainSchema } = require("../../models/DATABASE.js");
module.exports = {
    // NOTE TO SELF: This is the one mainly for STAFF infractions.
    data: new SlashCommandBuilder()
    .setName("infract")
    .setDescription("Ticket system (Embed menu overhaul soon)")
    .addUserOption((staff) => staff.setName("staff-member").setDescription("The staff member to file an infraction on.").setRequired(true))
    .addStringOption((reason) => reason.setName("reason").setDescription("Rationale for infracting aforementioned staff member.").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), // for general usage.
    /**
     * @param {import("discord.js").ChatInputCommandInteraction} interaction 
     */
    async execute(interaction) {
        await interaction.deferReply({flags: MessageFlags.Ephemeral});
        const managementRole = "1531444869195759746"; // Required role for offender to have.
        const higherStaffRole = "1531692074074636458"; // Required role to file infraction.

        const staff = interaction.options.getUser("staff-member");

        if (!interaction.member.roles.cache.has(higherStaffRole)) {
            await interaction.editReply({content: `*Only <@&${higherStaffRole}> staff members can use this command!*`});
            return;
        }
        if (!interaction.member.roles.cache.has(managementRole)) {
            await interaction.editReply({content: `This user is not part of the staff team. Please verify the target user to file an infraction against, or double-check their roles to see if they have <@&${managementRole}> assigned to them.`, components: []});
            return;
        }

        //const e = await mainSchema.findOne();
        await interaction.editReply({content: String(interaction.guild.members.cache.get(staff.id).roles.cache.has(managementRole))});
    },
};