const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// تشغيل ملفات الموقع
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("User connected");

  socket.username = "Anonymous";

  socket.on("set username", (name) => {
    if (name && name.trim() !== "") {
      socket.username = name;
    }
  });

  socket.on("chat message", (msg) => {
    if (!msg || msg.trim() === "") return;

    io.emit("chat message", {
      user: socket.username,
      message: msg
    });
  });
});

// تشغيل السيرفر
const PORT = 3000;
server.listen(PORT, () => {
  console.log("Server running on http://localhost:3000");
});
