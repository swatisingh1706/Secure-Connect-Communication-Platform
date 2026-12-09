
module.exports = (io) => {
  io.on("connection", (socket) => {
    console.log("A user connected:", socket.id);

    socket.on("chatMessage", (data) => {
      if (!data || typeof data.message !== "string" || !data.message.trim()) {
        return;
      }

      const messageData = {
        username: String(data.username || "Anonymous").slice(0, 30),
        message: data.message.trim().slice(0, 1000),
        timestamp: new Date()
      };

      io.emit("chatMessage", messageData);
    });

    socket.on("disconnect", () => {
      console.log("A user disconnected:", socket.id);
    });
  });
};
