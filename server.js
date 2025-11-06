// server.js
import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve front-end files
app.use(express.static("public"));

let users = {}; // { socketId: { name, lat, lon } }

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("updateLocation", (data) => {
    users[socket.id] = { name: data.name, lat: data.lat, lon: data.lon };
    io.emit("usersUpdate", users);
  });

  socket.on("sendMessage", (msg) => {
    io.emit("newMessage", msg);
  });

  socket.on("disconnect", () => {
    delete users[socket.id];
    io.emit("usersUpdate", users);
  });
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
