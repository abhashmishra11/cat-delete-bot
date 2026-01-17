const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const CAT_BOT_ID = "966695034340663367"; // cat bot id
const DELETE_AFTER = 30 * 1000; // 30 seconds

client.once("ready", () => {
  console.log("Bot is online!");
});

client.on("messageCreate", async (message) => {
  if (!message.guild) return;

  if (message.author.id === CAT_BOT_ID) {
    const channel = message.channel;
    const messageId = message.id;

    setTimeout(async () => {
      try {
        const msg = await channel.messages.fetch(messageId);
        await msg.delete();
        console.log("Deleted cat bot message");
      } catch (err) {
        // fails silently if already gone
      }
    }, DELETE_AFTER);
  }
});

client.login(process.env.BOT_TOKEN);

