import { io } from "socket.io-client";

//const socket = io("http://localhost:4000", { autoConnect: true });
const socket = io("https://quizora-server-89dv.onrender.com", { autoConnect: true });

export default socket;
