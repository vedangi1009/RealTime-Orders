const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const client = require("./db");
const startListener = require("./listener");

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

io.on("connection", (socket) => {
    console.log("Client connected");
});
app.get("/orders", async (req, res) => {

    try {

        const result = await client.query(
            "SELECT * FROM orders ORDER BY id ASC"
        );

        res.json(result.rows);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to fetch orders"
        });
    }
});
app.post("/orders", async (req, res) => {

    try {

        const {
            customer_name,
            product_name,
            status
        } = req.body;

        const result = await client.query(
            `
            INSERT INTO orders
            (customer_name, product_name, status)
            VALUES ($1, $2, $3)
            RETURNING *
            `,
            [customer_name, product_name, status]
        );

        res.status(201).json(result.rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to create order"
        });
    }
});
app.put("/orders/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const { status } = req.body;

        const result = await client.query(
            `
            UPDATE orders
            SET status = $1,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = $2
            RETURNING *
            `,
            [status, id]
        );

        res.json(result.rows[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to update order"
        });
    }
});
app.delete("/orders/:id", async (req, res) => {

    try {

        const { id } = req.params;

        const result = await client.query(
            `
            DELETE FROM orders
            WHERE id = $1
            RETURNING *
            `,
            [id]
        );

        res.json({
            message: "Order deleted",
            order: result.rows[0]
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Failed to delete order"
        });
    }
});

startListener(io);

server.listen(3000, () => {
    console.log("Server running on port 3000");
});