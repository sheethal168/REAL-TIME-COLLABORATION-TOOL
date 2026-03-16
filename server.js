const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let sharedContent = "";
let userCount = 0;

io.on("connection", (socket) => {
    userCount++;
    console.log("User connected:", socket.id);

    socket.emit("load-document", sharedContent);
    io.emit("user-count", userCount);

    socket.on("text-change", (data) => {
        sharedContent = data;
        socket.broadcast.emit("update-text", sharedContent);
    });

    socket.on("disconnect", () => {
        userCount--;
        console.log("User disconnected:", socket.id);
        io.emit("user-count", userCount);
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});