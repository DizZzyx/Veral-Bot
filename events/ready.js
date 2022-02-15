module.exports = async (client) => {
  console.log(`[API] Logged in as ${client.user.username}`);
  let totalUsers = client.guilds.cache.reduce((acc, value) => acc + value.memberCount, 0)
    var activities = [ `${totalUsers} users!` ], i = 0;
       console.log(`Ready as ${client.user.tag} to serve in ${client.channels.cache.size} channels on ${client.guilds.cache.size} servers, for a total of ${activities[i++ % activities.length]} .`)

    setInterval(() => client.user.setActivity(`V.help | ${activities[i++ % activities.length]} | ${client.guilds.cache.size} Server | Verified`, { type: "WATCHING" }),3000)
    
  await client.user.setActivity("V.help | Best Music Bot ! | Music", {
    type: "LISTENING",//can be LISTENING, WATCHING, PLAYING, STREAMING
  });
};


