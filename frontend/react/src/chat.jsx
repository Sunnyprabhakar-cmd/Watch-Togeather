import http from "http";
import {Server} from "socket.io";

const server=http.createServer();
const io=new Server(server,{
    cors:{origin:"*"}
})