/* 
Répond "feur" si un utilisateur finit sa phrase par "quoi"
*/
const { Events, EmbedBuilder } = require('discord.js');

module.exports = {
    name: Events.MessageCreate,
    async execute(message) {
        // Expression régulière permettant de chercher les correspondances de fin de phrase avec "quoi".
        const regex = /quoi(ent)?[\s?!.]*$/i;
        if (message.author.bot || !regex.test(message.content)) return;
        message.reply({ 
            embeds: [
                new EmbedBuilder()
                    .setColor(0xFF0090)
                    .setTitle("feur")
            ]
        }).catch(console.error);
    }
};

