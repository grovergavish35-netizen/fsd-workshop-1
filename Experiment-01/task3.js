console.log("Start");

setTimeout(() => {
    console.log("setTimeout callback");

    setImmediate(() => {
        console.log("setImmediate callback");
    });
}, 0);

process.nextTick(() => {
    console.log("process.nextTick callback");
});

console.log("End");
