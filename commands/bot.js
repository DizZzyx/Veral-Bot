const Discord = require('discord.js');
module.exports = {
    name: 'bot',
    aliases: ['about'],
    category: 'Infos',
    utilisation: '{prefix}bot',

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
        .setTitle("Info Veral-Bot")
        .setAuthor(msg.guild.name, msg.guild.iconURL() ? msg.guild.iconURL() : Relax.user.displayAvatarURL())
        .setThumbnail("https://cdn.discordapp.com/attachments/863702528860618752/888569505847054336/20210918_023749.png")
        .setFooter("Requested by " + msg.author.tag, msg.author.avatarURL({format: "png",dynamic: true,size: 2048}))
        .addFields(
            { name: '``🌀 My Ping :``', value: Date.now() - msg.createdTimestamp + 'MS', inline: true },
            { name: '``💱 Ram MB :``', value: ram + 'MB' , inline: true},
            { name: '``🔰 Created at :``', value: botcreated, inline: true },
            { name: '``🌍 Server :``', value: botguild, inline: true },
	    { name: '``👥 Users :``', value: Relax.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString(), inline: true },
	    { name: '``🛠 All Commands :``', value: Relax.commands.size, inline: true },
        )
        .addFields(
            { name: '``♻ All Channels :``', value: botchannel, inline: true},
            { name: '``👤 My Name :``', value: Relax.user.tag, inline: true },
            { name: '``✨ My ID :``', value: Relax.user.id, inline: true},
            { name: '``📊 DiscordJS :``', value: Discord.version, inline: true },
        )
        .addFields(
            { name: '``📈 Arch :``', value: process.arch, inline: true },
            { name: '``⚙ Node.js Version :``', value: process.version, inline: true },
            { name: '``📡 Platform :``', value: process.platform, inline: true },
            { name: '``🛡 My Prefix :``', value: 'V.' , inline: true},
            { name: '``📕 Language Program Discord.js :``', value: `Java Script`, inline: true},
        )
            .addFields(
            { name: '``✉ Language Website :``', value:  `Html | Css`, inline: true},
            { name: '``🎭 Developer Bot :``', value: `<@583048932154802198>`, inline: true},
            { name: '``⏱ System time :``', value: botuptime, inline: true },
            { name: "🌹 Invite" , value: "[Click Here](https://discord.com/oauth2/authorize?client_id=884530136236576828&permissions=37080128&scope=bot)", inline: true },
            { name: "⭐ Website" , value: "[Click Here](https://veral-bot.netlify.app/)", inline: true },
            { name: "❄ Supprot" , value: "[Click Here](https://discord.gg/NATfTr9cNS)", inline: true }
            )
        .setTimestamp()

    msg.channel.send(serverembed)
    }}
