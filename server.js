const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

app.use(express.static("public"));

io.on("connection", (socket) => {

    socket.on("chat-message", (msg) => {
        io.emit("chat-message", msg);
    });

    socket.on("signal", (data) => {
        socket.broadcast.emit("signal", data);
    });

    socket.on("disconnect", () => {
        socket.broadcast.emit("user-left", socket.id);
    });
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});