const client = require("./db");

async function startListener(io) {

    await client.query("LISTEN orders_channel");

    console.log("Listening for database changes...");

    client.on("notification", (msg) => {

        const payload = JSON.parse(msg.payload);

        console.log("Database Change:", payload);

        io.emit("order_update", payload);
    });
}

module.exports = startListener;