
require("dotenv").config();

const { Telegraf, Markup } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

const MOVIES = {
movie1: "BAACAgUAAxkBAAORajuYndmZXfGZpv26eQLX2wMJG0wAAn4iAAN24VX6VPwIWnP3sjwE",
movie2: "BAACAgUAAxkBAAOGajuSrMAvNPU_Dzw-CttmKQsLCXUAAqkfAAL63eBVvMzy4K4gtTU8BA"
};

// START
bot.start((ctx)=>{

ctx.reply(
"🎬 Welcome",
Markup.keyboard([
["🎥 បញ្ជីរឿង"]
]).resize()
);

});

// RECEIVE VIDEO → GET FILE ID
bot.on("video",(ctx)=>{

const fileId =
ctx.message.video.file_id;

console.log(
"\n========== FILE ID =========="
);

console.log(
fileId
);

console.log(
"=============================\n"
);

ctx.reply(
"✅ បានទទួល Video\nFile ID បង្ហាញក្នុង Terminal"
);

});

// MOVIE LIST
bot.hears(
"🎥 បញ្ជីរឿង",
(ctx)=>{

ctx.reply(
"ជ្រើសរើសរឿង",
Markup.inlineKeyboard([

[
Markup.button.callback(
"🎬 Movie 1",
"movie1"
)
],

[
Markup.button.callback(
"🎬 Movie 2",
"movie2"
)
]

])

);

}

);

// SEND VIDEO
async function sendMovie(
ctx,
fileId,
title
){

try{

if(!fileId){

return ctx.reply(
"❌ មិនទាន់មាន File ID"
);

}

await ctx.reply(
"⏳ កំពុងផ្ញើ..."
);

await ctx.replyWithVideo(
fileId,
{
caption:title
}
);

}
catch(e){

console.log(e);

ctx.reply(
"❌ Send failed"
);

}

}

// BUTTONS
bot.action(
"movie1",
(ctx)=>
sendMovie(
ctx,
MOVIES.movie1,
"🎬 Movie 1"
)
);

bot.action(
"movie2",
(ctx)=>
sendMovie(
ctx,
MOVIES.movie2,
"🎬 Movie 2"
)
);

module.exports = bot;

