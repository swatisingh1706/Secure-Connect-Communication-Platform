require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { connectDB } = require("./config/db");
const notesRoutes = require("./routes/notesRoutes");
const initializeChat = require("./sockets/chatSocket");

const authRoutes = require("./routes/authRoutes");


const app = express();
const server = http.createServer(app);

const io = new Server(server);
initializeChat(io);

app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Secure Connect API is running!",
        status: "Active"
    });
});

app.get("/chat", (req, res) => {
  res.sendFile(require("path").join(__dirname, "chat-test.html"));
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);


const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();