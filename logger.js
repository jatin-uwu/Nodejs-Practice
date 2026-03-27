const EventEmitter = require('events');
const emitter = new EventEmitter();

// Event listener
emitter.on('log', (message) => {
    console.log("LOG EVENT:", message);
});

// Function to trigger event
function logMessage(msg) {
    emitter.emit('log', msg);
}

module.exports = logMessage;