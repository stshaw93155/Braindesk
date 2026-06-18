import { Client, GatewayIntentBits, Message, EmbedBuilder } from "discord.js";
import Anthropic from "@anthropic-ai/sdk";
import "dotenv/config";
import { prisma } from "@supportbot-pro/db";

// Load environment variables from the root .env file if running from the root workspace
import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../../../.env") });

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const PREFIX = "!";

client.once("ready", () => {
  console.log(`🤖 BrainDesk AI Bot is online as ${client.user?.tag}!`);
});

client.on("messageCreate", async (message: Message) => {
  if (message.author.bot) return;
  if (!message.content.startsWith(PREFIX)) return;

  const args = message.content.slice(PREFIX.length).trim().split(/ +/);
  const commandName = args.shift()?.toLowerCase();

  const guildId = message.guildId;
  if (!guildId) return;

  try {
    switch (commandName) {
      case "help":
        await handleHelpCommand(message);
        break;
      case "setup":
        await handleSetupCommand(message, guildId);
        break;
      case "status":
        await handleStatusCommand(message, guildId);
        break;
      case "train":
        await message.reply("🧠 Training knowledge base... (Mock Implementation)");
        break;
      case "retrain":
        await message.reply("🔄 Re-indexing knowledge... (Mock Implementation)");
        break;
      case "ask":
        await handleAskCommand(message, args.join(" "));
        break;
      case "ticket":
        await handleTicketCommand(message, guildId);
        break;
    }
  } catch (error) {
    console.error(`Error executing command ${commandName}:`, error);
    await message.reply("❌ An error occurred while processing that command.");
  }
});

async function handleHelpCommand(message: Message) {
  const embed = new EmbedBuilder()
    .setTitle("BrainDesk AI Commands")
    .setColor("#6366f1")
    .setDescription("Here are the available commands:")
    .addFields(
      { name: "!setup", value: "Initialize the workspace for this server." },
      { name: "!status", value: "Show training status and indexed pages." },
      { name: "!train", value: "Train the knowledge base." },
      { name: "!retrain", value: "Re-index knowledge." },
      { name: "!ask <question>", value: "Ask the AI a question manually." },
      { name: "!ticket", value: "Create a support ticket." },
      { name: "!help", value: "Show this command list." }
    );

  await message.reply({ embeds: [embed] });
}

async function handleSetupCommand(message: Message, guildId: string) {
  const serverName = message.guild?.name || "Unknown Server";
  const ownerId = message.guild?.ownerId || message.author.id;

  // In a real scenario, this would create the server in the database
  // await prisma.server.upsert({ ... })
  
  await message.reply(`✅ BrainDesk workspace initialized for **${serverName}**! \nHead to the dashboard to connect your knowledge base.`);
}

async function handleStatusCommand(message: Message, guildId: string) {
  const embed = new EmbedBuilder()
    .setTitle("BrainDesk Status")
    .setColor("#22c55e")
    .addFields(
      { name: "Training Status", value: "🟢 Online & Ready", inline: true },
      { name: "Indexed Pages", value: "142 Pages", inline: true },
      { name: "Uploaded Files", value: "5 PDFs", inline: true }
    );

  await message.reply({ embeds: [embed] });
}

async function handleAskCommand(message: Message, question: string) {
  if (!question) {
    await message.reply("Please provide a question. Example: `!ask How do refunds work?`");
    return;
  }

  const thinkingMessage = await message.reply("🤔 Searching knowledge base...");

  try {
    // Simulated vector retrieval context
    const context = "Refunds are processed within 14 business days. You can cancel at any time.";
    
    const response = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 500,
      system: `You are BrainDesk AI, a helpful support assistant. Answer the user's question based strictly on the provided context.\n\nContext:\n${context}`,
      messages: [{ role: "user", content: question }]
    });

    const answer = (response.content[0] as any).text || "I couldn't generate an answer.";

    const embed = new EmbedBuilder()
      .setColor("#6366f1")
      .setDescription(answer)
      .setFooter({ text: "Powered by BrainDesk AI (Claude)" });

    await thinkingMessage.edit({ content: "", embeds: [embed] });
  } catch (error) {
    console.error("Claude API Error:", error);
    await thinkingMessage.edit("❌ I encountered an error connecting to the AI. Please try again later.");
  }
}

async function handleTicketCommand(message: Message, guildId: string) {
  try {
    const thread = await message.startThread({
      name: `Ticket - ${message.author.username}`,
      autoArchiveDuration: 60,
      reason: 'Support Ticket created',
    });
    await thread.send(`Hello ${message.author}! Support staff will be with you shortly.\n\nYou can also type \`!ask\` here to get AI help in the meantime.`);
    await message.reply(`🎫 Support ticket created! Check out the thread here: <#${thread.id}>`);
  } catch (error) {
    console.error("Failed to create ticket thread:", error);
    await message.reply("❌ Sorry, I couldn't create a ticket thread. Please make sure I have the 'Create Public Threads' permission.");
  }
}

client.login(process.env.DISCORD_TOKEN);
