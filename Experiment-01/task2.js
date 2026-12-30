const EventEmitter = require("events");

const button = new EventEmitter();

button.on("click", () => {
    console.log("Button was clicked!");
});

button.on("mouseover", () => {
    console.log("Mouse moved over the button!");
});

console.log("Simulating DOM Events:");

button.emit("click");
button.emit("mouseover");
