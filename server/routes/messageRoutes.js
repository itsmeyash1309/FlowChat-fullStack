import express from 'express';
import { getAllMessages, getSidebarUsers, markAsSeen, sendMessage } from '../controller/messageController.js';
import { isAuthorised } from '../middlewares/auth-middleware.js';

export const msgRouter = express.Router();

msgRouter.post("/send/:id",isAuthorised ,sendMessage);
msgRouter.get("/get/:id",isAuthorised,getAllMessages);
msgRouter.get("/users", isAuthorised, getSidebarUsers);
msgRouter.put("/mark/:id", isAuthorised, markAsSeen);