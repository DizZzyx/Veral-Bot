require("dotenv").config();//Loading .env
const fs = require("fs");
const { Collection, Client } = require("discord.js");
const discord = require("discord.js");

const client = new Client();//Making a discord bot client
client.commands = new Collection();//Making client.commands as a Discord.js Collection
client.queue = new Map()

client.config = {
  prefix: 'V.',
  PREFIX: 'V.',
  SOUNDCLOUD: process.env.SOUNDCLOUD_CLIENT_ID
}

//Loading Events
fs.readdir(__dirname + "/events/", (err, files) => {
  if (err) return console.error(err);
  files.forEach((file) => {
    const event = require(__dirname + `/events/${file}`);
    let eventName = file.split(".")[0];
    client.on(eventName, event.bind(null, client));
    console.log("Loading Event: "+eventName)
  });
});

//Loading Commands
fs.readdir("./commands/", (err, files) => {
  if (err) return console.error(err);
  files.forEach((file) => {
    if (!file.endsWith(".js")) return;
    let props = require(`./commands/${file}`);
    let commandName = file.split(".")[0];
    client.commands.set(commandName, props);
    console.log("Loading Command: "+commandName)
  });
});




client.on("ready", () => console.log("Bot is online!"));
client.on("warn", console.warn);
client.on("error", console.error);


/*
const DBL = require("dblapi.js");
const dbl = new DBL('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Ijg3NzMyNzMxMjMzNTU1MjU2MyIsImJvdCI6dHJ1ZSwiaWF0IjoxNjMwMjYxNjkzfQ.12kN8_BXMdLCxN_W1fQl17Q1VMVyQ47Bg08CrxYz-sw', client);

dbl.getBot("884530136236576828").then(bot => {
    console.log(bot.username) // "Luca"
});

dbl.on('posted', () => {
		console.log('POSTED SERVER COUNT TO TOP.GG');
	});
// Optional events

dbl.on('error', e => {
 console.log(`Oops! ${e}`);
})
setInterval(() => {
  dbl.postStats({
    serverCount: client.guilds.cache.size
  })
}, 1800000)

*/

const fetch = require("node-fetch");
const PREFIX = "V.";

const ACTIVITIES = {
    "poker": {
        id: "755827207812677713",
        name: "Poker Night"
    },
    "betrayal": {
        id: "773336526917861400",
        name: "Betrayal.io"
    },
    "youtube": {
        id: "755600276941176913",
        name: "YouTube Together"
    },
    "fishington": {
        id: "814288819477020702",
        name: "Fishington.io"
    }
};

client.on("ready", () => console.log("Bot is online!"));
client.on("warn", console.warn);
client.on("error", console.error);

client.on("message", async message => {
    if (message.author.bot || !message.guild) return;
    if (message.content.indexOf(PREFIX) !== 0) return;

    const args = message.content.slice(PREFIX.length).trim().split(" ");
    const cmd = args.shift().toLowerCase();

    if (cmd === "live") {
        const channel = message.mentions.channels.first() || message.guild.channels.cache.get(args[0]);
        if (!channel || channel.type !== "voice") return message.channel.send("❌ | Invalid channel specified!");
        if (!channel.permissionsFor(message.guild.me).has("CREATE_INSTANT_INVITE")) return message.channel.send("❌ | I need `CREATE_INSTANT_INVITE` permission");

        fetch(`https://discord.com/api/v8/channels/${channel.id}/invites`, {
            method: "POST",
            body: JSON.stringify({
                max_age: 86400,
                max_uses: 0,
                target_application_id: "755600276941176913", // youtube together
                target_type: 2,
                temporary: false,
                validate: null
            }),
            headers: {
                "Authorization": `Bot ${client.token}`,
                "Content-Type": "application/json"
            }
        })
            .then(res => res.json())
            .then(invite => {
                if (invite.error || !invite.code) return message.channel.send("❌ | Could not start **YouTube Together**!");
                message.channel.send(`✅ | Click here to start **YouTube Together** in ${channel.name}: <https://discord.gg/${invite.code}>`);
            })
            .catch(e => {
                message.channel.send("❌ | Could not start **YouTube Together**!");
            })
    }
    
    // or use this
    if (cmd === "activity") {
        const channel = message.guild.channels.cache.get(args[0]);
        if (!channel || channel.type !== "voice") return message.channel.send("❌ | Invalid channel specified!");
        if (!channel.permissionsFor(message.guild.me).has("CREATE_INSTANT_INVITE")) return message.channel.send("❌ | I need `CREATE_INSTANT_INVITE` permission");
        const activity = ACTIVITIES[args[1] ? args[1].toLowerCase() : null];
        if (!activity) return message.channel.send(`❌ | Correct formats:\n${Object.keys(ACTIVITIES).map(m => `- **${PREFIX}activity <Channel_ID> ${m}**`).join("\n")}`);

        fetch(`https://discord.com/api/v8/channels/${channel.id}/invites`, {
            method: "POST",
            body: JSON.stringify({
                max_age: 86400,
                max_uses: 0,
                target_application_id: activity.id,
                target_type: 2,
                temporary: false,
                validate: null
            }),
            headers: {
                "Authorization": `Bot ${client.token}`,
                "Content-Type": "application/json"
            }
        })
            .then(res => res.json())
            .then(invite => {
                if (invite.error || !invite.code) return message.channel.send(`❌ | Could not start **${activity.name}**!`);
                message.channel.send(`✅ | Click here to start **${activity.name}** in **${channel.name}**: <https://discord.gg/${invite.code}>`);
            })
            .catch(e => {
                message.channel.send(`❌ | Could not start **${activity.name}**!`);
            })
    }
});


client.on("guildCreate",  async (guild) => {
  const guildchannel = guild.channels.cache.filter(chx => chx.type === "text").find(x => x.rawPosition === 0);
  //const invite = await guildchannel.createInvite({maxAge: 0});                                                     
   const serverEmbed = new discord.MessageEmbed()
  .setTitle("Added Server!")
  .setColor("#008000")
  .setTimestamp()
  .setThumbnail(guild.iconURL)
  .addField("Name Server",`${guild.name} , (${guild.id})`)
  .addField('Server Owner', guild.owner)
  .addField("Member Count",`${client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()} Member`)
  .setFooter(`New Server Count: ${client.guilds.cache.size}`)
  //.setDescription(" With Invite Code: https://discord.gg/" + invite.code)
    client.channels.cache.get('887826386738348102').send(serverEmbed)

});


      client.on("guildDelete", async guild => {
const guildchannel = guild.channels.cache.filter(chx => chx.type === "text").find(x => x.rawPosition === 0);
   const serverEmbed = new discord.MessageEmbed()
  .setTitle("Remove Server!")
  .setColor("RED")
  .setThumbnail(guild.iconURL)
  .setTimestamp()
  .addField("Name Server",`${guild.name} , (${guild.id})`)
  .addField('Server Owner', guild.owner)
  .addField("Member Count",`${client.guilds.cache.reduce((a, b) => a + b.memberCount, 0).toLocaleString()} Member`)
  .setFooter(`New Server Count: ${client.guilds.cache.size}`)
    client.channels.cache.get('887826386738348102').send(serverEmbed)

});

//Logging in to discord
client.login('ODg0NTMwMTM2MjM2NTc2ODI4.GgY_pA.g9MvrZuFhk8Wwuj5tXYgpI82w3GtLb4sTTVmNg')
