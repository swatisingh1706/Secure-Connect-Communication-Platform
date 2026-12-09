const EventEmitter = require("events");

const noteEvents = new EventEmitter();

noteEvents.on("noteCreated", (data) => {
  console.log("Event: Note Created", data);
});

noteEvents.on("noteUpdated", (data) => {
  console.log("Event: Note Updated", data);
});

noteEvents.on("noteDeleted", (data) => {
  console.log("Event: Note Deleted", data);
});

module.exports = noteEvents;