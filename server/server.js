import express from 'express';
import { configDotenv } from 'dotenv';
//configure env file
configDotenv();
import cors from "cors";
import http from 'http';
import { connectToDb } from './database/db.js';
import { userRouter } from './routes/userRoutes.js';
import { msgRouter } from './routes/messageRoutes.js';
import {Server} from 'socket.io'

//connect to database
connectToDb();




const app = express();
const server = http.createServer(app);

//middlewares

app.use(express.json({ limit: "10mb" }));
app.use(cors());

app.use("/api/auth", userRouter);
app.use("/api/chat", msgRouter);

export const io = new Server(server, {
    cors: { origin: "*" }
});

//to store online users
export const usersSocket = {}; // userId: socketId

io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    console.log("user Connected", userId);

    if (userId) usersSocket[userId] = socket.id;

    //emit online users to all connected clients
    io.emit("getOnlineUsers", Object.keys(usersSocket));

    socket.on("disconnect", () => {
        console.log("User Disconnected", userId);
        delete usersSocket[userId];
        io.emit("getOnlineUsers", Object.keys(usersSocket));
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`server is live on port ${PORT}`);
});