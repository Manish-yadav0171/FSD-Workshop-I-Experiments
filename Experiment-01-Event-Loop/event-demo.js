
// const EventEmitter = require("events");

// // 1. Create a custom EventEmitter
// const myEmitter = new EventEmitter();

// // 2. Register custom events
// myEmitter.on("greet", (name) => {
//     console.log(`Hello, ${name}!`);
// });

// myEmitter.on("exit", (code) => {
//     console.log(`Exit event received with code ${code}.`);
// });

// // 3. Simulate DOM-like click events
// const button = new EventEmitter();

// button.on("click", () => {
//     console.log("Listener 1: button clicked");
// });

// button.on("click", () => {
//     console.log("Listener 2: update interface");
// });

// // 4. Trigger custom events
// myEmitter.emit("greet", "Student");
// myEmitter.emit("exit", 0);

// // 5. Trigger click event
// button.emit("click");

// // 6. Print synchronous start message
// console.log("1. Synchronous start");

// // 7. Demonstrate Node.js Event Loop
// process.nextTick(() => {
//     console.log("2. process.nextTick callback");
// });

// setTimeout(() => {
//     console.log("3. setTimeout callback");
// }, 0);

// setImmediate(() => {
//     console.log("4. setImmediate callback");
// });

// // 8. Print synchronous end message
// console.log("5. Synchronous end");

const EventEmitter = require("events");

// 1. Create a custom EventEmitter
const myEmitter = new EventEmitter();

// 2. Register custom events
myEmitter.on("greet", (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js.`);
});

myEmitter.on("exit", (code) => {
    console.log(`Program exited with code: ${code}`);
});

// 3. Simulate DOM-like click events
const button = new EventEmitter();

button.on("click", () => {
    console.log("Button clicked: First listener");
});

button.on("click", () => {
    console.log("Button clicked: Second listener");
});

// 4. Start the program
console.log("Program Started");

// 5. Trigger custom events
myEmitter.emit("greet", "Manish");
myEmitter.emit("exit", 0);

// 6. Trigger click event
button.emit("click");

// 7. Demonstrate Node.js Event Loop
process.nextTick(() => {
    console.log("Next Tick Callback");
});

setTimeout(() => {
    console.log("SetTimeout Callback");
}, 0);

setImmediate(() => {
    console.log("SetImmediate Callback");
});

// 8. Synchronous message
console.log("Program Ended");

