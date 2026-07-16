const readline = require("readline");
const obj = readline.createInterface(process.stdin, process.stdout);

obj.setPrompt("Jay :");
obj.prompt();

obj.on("line", (data) => {
    msg = data.toLowerCase();

    if (msg.includes("hi")) {
        console.log("bot: Hello");
    }
    else if (msg.includes("who")) {
        console.log("bot: i m a chatbot");
    }
    else {
        console.log(`bot: Sorry I can't understand ${msg}`);
    }
});