const express = require ("express");
const http = require("http");
const {Server} = require("socket.io");
const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get("/",(req,res)=>{
    res.sendFile(__dirname + "/index.html");
});
    io.on("connection",(socket)=>{
        console.log("New client connected");
        socket.on("chat message",(msg)=>{
            console.log("Received:",msg);
            io.emit("chat message",msg)
        });
        socket.on("disconnected",()=>{
            console.log("Client disconnected");
        });
    });
    server.listen(3000,()=>{
        console.log('server listening on port 3000...');
    });

