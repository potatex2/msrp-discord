const { SlashCommandBuilder, PermissionFlagsBits, MessageFlags } = require('discord.js');
module.exports = {
	data: new SlashCommandBuilder()
    .setName("manage-role")
    .setDescription("Manages/toggles the specified role of the target user.")
    .addMentionableOption((user) => user.setName("target").setDescription("target user for role management.").setRequired(true))
    .addRoleOption((role) => role.setName("role").setDescription("Which role?").setRequired(true))
    .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers), //temp
    async execute(interaction) {
        interaction.deferReply().then(() => {
                const target = interaction.options.getMember("target");
                const role = interaction.options.getRole("role");
                if (target) {
                    if (target.roles.cache.find((role2) => role2.id === role.id)) {
                        target.roles.remove(role);
                        interaction.editReply({content: `Removed \`${role.name}\` from user: **${target}**.`});
                    }
                    else {
                        target.roles.add(role);
                        interaction.editReply({content: `Added the role \`${role.name}\` to user: **${target}**.`});
                    }
                }
            }
        );
    },
};