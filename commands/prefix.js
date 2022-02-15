const Discord = require('discord.js');
module.exports = {
    name: 'prefix',
    aliases: ['about'],
    category: 'Infos',
    utilisation: '{prefix}prefix',

  run: async(Relax, msg, args) => {
      
    let totalSeconds = (Relax.uptime / 1000);
  let week = ("0" + Math.floor(totalSeconds / 3600000)).slice(-2);
  let days = ("0" + Math.floor(totalSeconds / 86400)).slice(-2);
  let hours = ("0" + Math.floor(totalSeconds / 3600)).slice(-2);
  totalSeconds %= 3600;
  let minutes = ("0" + Math.floor(totalSeconds / 60)).slice(-2);
  let seconds = ("0" + Math.floor(totalSeconds % 60)).slice(-2);

  let botuptime = `${week} weeks ${days} days, ${hours} hrs, ${minutes} min , ${seconds} sec`;
  let botguild = Relax.guilds.cache.size.toLocaleString();
    let usere = Relax.users.cache.size.toLocaleString();
  let botchannel = Relax.channels.cache.size.toLocaleString();
  let botcreated = Relax.user.createdAt.toISOString().replace(/T/, ' ').replace(/\..+/, '');

  let guild = msg.guild;
function checkDays(date) {
    let now = new Date();
    let diff = now.getTime() - date.getTime();
    let days = Math.floor(diff / 86400000);
    return days + (days == 1 ? " day" : " days") + " ago";
};
    var ram = (process.memoryUsage().rss/(1024 * 1024)).toFixed(2);
    //var heapUsed = (process.memoryUsage().heapUsed/(1024 * 1024)).toFixed(2);

    const serverembed = new Discord.MessageEmbed()
        .setColor("RANDOM")
        .setTitle("My Prefix")
        .setAuthor(msg.guild.name, msg.guild.iconURL() ? msg.guild.iconURL() : Relax.user.displayAvatarURL())
        .setThumbnail(guild.iconURL())
        .addFields(
            { name: '``My Prefix``', value: 'V.' , inline: true},
        )
        .setTimestamp()

    msg.channel.send(serverembed)
    }}
