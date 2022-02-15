const Discord = require('discord.js')
const { MessageEmbed } = require("discord.js");

module.exports = {
 name: "feedback",
   aliases: ["feed", "feed-back"],
 description:'Give feedback about the bot',
  
  
   run: async (client, message, args) => { 
    const channel = await client.channels.fetch("893456527363551243")
   if(!args[0]) return message.channel.send("You will need to enter a message")
    let messageArgs = args.join(" "); 
   const embed = new MessageEmbed()
           .setTitle("Feedback")
        .setColor("RED")
        .addField("They sent the following feedback", `\n\n\`\`\`${messageArgs}\`\`\``)
        .addField('Author:', message.author)
        .addField("Name Server",`${message.guild.name}`)
        //.addField("User In Top.gg Server And Website: https://top.gg/user/" + author)
        .setThumbnail(message.author.displayAvatarURL())
        .setTimestamp(new Date())
   channel.send(embed);
}
}
