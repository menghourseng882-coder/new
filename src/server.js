require("dotenv").config();

const express = require("express");
const bot = require("./bot");

// Verify required environment variables
if (!process.env.BOT_TOKEN) {
  console.error("FATAL ERROR: BOT_TOKEN environment variable is missing.");
  process.exit(1);
}

const PORT = process.env.PORT || 5000;
const DOMAIN = process.env.RENDER_EXTERNAL_URL || "https://new-eunj.onrender.com";
const WEBHOOK_PATH = "/telegram";
const WEBHOOK_URL = `${DOMAIN.replace(/\/$/, "")}${WEBHOOK_PATH}`;

const app = express();

// Telegraf webhook callback integration
app.use(bot.webhookCallback(WEBHOOK_PATH));

// Root route
app.get("/", (req, res) => {
  res.send("Bot is running!");
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Start Express server and register webhook
app.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);
  try {
    console.log(`Registering webhook automatically: ${WEBHOOK_URL}`);
    await bot.telegram.setWebhook(WEBHOOK_URL);
    console.log("Webhook registered successfully.");
  } catch (err) {
    console.error("Failed to register webhook on startup:", err);
  }
});