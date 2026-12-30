const EventEmitter = require("events");

const myEmitter = new EventEmitter();

myEmitter.on("greet", () => {
    console.log("Hello Gavish! Welcome to Node.js Events.");
});

myEmitter.on("exit", () => {
    console.log("Exit event triggered.");
});

myEmitter.emit("greet");
myEmitter.emit("exit");
