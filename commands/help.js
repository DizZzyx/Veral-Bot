const Discord = require("discord.js");
const { MessageEmbed } = require("discord.js");

module.exports = {
  name: "help",
  aliases: ["h", "Help"],
  description: "Show Help Command",
  usage: "Help",
  run: async(client, message, args) => {
 

    let embed = new MessageEmbed()
    .setColor("RANDOM")
    .setTitle(`Veral Help`)
    .setThumbnail('https://cdn.discordapp.com/attachments/863702528860618752/888569505847054336/20210918_023749.png')
    .setDescription(`<a:warn:881661808224661545> My Prefix is ︙**V.**
 
 ●▬▬▬▬▬▬▬๑<a:down:879418246305054770>๑▬▬▬▬▬▬▬●
<a:ss:881655916796211220>︙**General Command**

 <a:Right:879439413560635443> \`V.help\` - \`V.invite\` - \`V.bot\`         
 <a:Right:879439413560635443> \`V.feedback\` - \`V.user\` - \`V.server\`
 <a:Right:879439413560635443> \`V.vote\` - \`V.systemtime\`- \`V.prefix\`
 <a:Right:879439413560635443> \`V.avatar\`
 
 ●▬▬▬▬▬▬▬๑<a:down:879418246305054770>๑▬▬▬▬▬▬▬●
<a:music:881655922089398363>︙**Music Command**

 > <a:Right:879439413560635443> \`V.loop\` - \`V.lyrics\` - \`V.leave\`
 > <a:Right:879439413560635443> \`V.pause\` - \`V.play\` - \`V.nowplaying\`
 > <a:Right:879439413560635443> \`V.queue\` - \`V.remove\` - \`V.playlist\`
 > <a:Right:879439413560635443> \`V.resume\` - \`V.shuffle\` - \`V.skip\` 
 > <a:Right:879439413560635443> \`V.search\` - \`V.stop\` - \`V.volume\`
 > <a:Right:879439413560635443> \`V.skipto\` - \`V.live <#channel-id>\`
  
 ●▬▬▬▬▬▬▬๑<a:down:879418246305054770>๑▬▬▬▬▬▬▬●
<a:musical:879413762262700043>︙**Music Easy Commands**

 > <a:Right:879439413560635443> \`V.l\` - \`V.ly\` - \`V.dis\`
 > <a:Right:879439413560635443> \`V.pau\` - \`V.p\` - \`V.np\`
 > <a:Right:879439413560635443> \`V.q\` - \`V.rm\` - \`V.pl\`
 > <a:Right:879439413560635443> \`V.res\` - \`V.sh\` - \`V.s\` 
 > <a:Right:879439413560635443> \`V.sc\` -  \`V.st\` - \`V.v\`
 > <a:Right:879439413560635443> \`V.sk\`
 
 ●▬▬▬▬▬▬▬๑<a:down:879418246305054770>๑▬▬▬▬▬▬▬●
<a:king:893133350208933958>︙**Gif Commands**

 > <a:Right:879439413560635443> \`V.anime\` - \`V.baby\` - \`V.boy\`
 > <a:Right:879439413560635443> \`V.girl\` - \`V.love\` - \`V.neon\`
 > <a:Right:879439413560635443> \`V.animal\`
 
●▬▬▬▬▬▬▬๑<a:down:879418246305054770>๑▬▬▬▬▬▬▬●
<a:info:881657786289762404>︙**Links**
[Server](https://discord.gg/NATfTr9cNS)**-**[Invite](https://discord.com/oauth2/authorize?client_id=884530136236576828&permissions=66386752&scope=bot)**-**[Website](https://veral-bot.netlify.app/)**-**[Vote](https://top.gg/bot/884530136236576828/vote)
`)  
  .setImage(`https://cdn.discordapp.com/attachments/737414253945946162/918611448257708042/standard.gif`)
    .setFooter(`${message.author.username}`)
//  .setImage(``)
//  .setTimestamp();   
  message.react(`<a:check:881661809206100088>`)
  return message.channel.send(embed);
   
     }
 };
