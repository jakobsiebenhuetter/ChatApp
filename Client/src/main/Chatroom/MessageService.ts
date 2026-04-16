import {io, Socket} from 'socket.io-client';
export const socket = io('http://localhost:4000');
// export const socket: Socket = io();

socket.on("connection", () => {});