require("dotenv").config();

const express=
require("express");

const bot=
require("./bot");

const app=
express();

bot.launch();

app.listen(
process.env.PORT,
()=>{

console.log(
"Running"
);

});