require("dotenv").config();

const express=
require("express");

const bot=
require("./bot");

const app=
express();

app.get("/", (req, res) => {
  res.send("Bot is running!");
});

bot.launch();

app.listen(
process.env.PORT,
()=>{

console.log(
"Running"
);

});