const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("time", (message) => {
  // this registers a listener
  console.log("Time received:", message);
});

setInterval(() => {
  emitter.emit("time", new Date().toISOString());
}, 5000)