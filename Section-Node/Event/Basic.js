
// Import the events module

// normally whn we import fs module, os module thn we take os or fs but whn u are playing with Events thn u are getting
// a class actually and we always use pascal in which the first letter is Capital

const EvenEmitter = require("events");

// Create an event emitter instance
// now as events are class so we need instance for that

const myEmiiter = new EvenEmitter(); // created an instance


// Register an event listener
myEmiiter.on('greet', ()=>{ // we define
    console.log("HELLOOOOOOOOOO");
    
})

// Emit the event
myEmiiter.emit('greet');  // we call 


// frm normal js the difference we have that if u call many times thn it is going
// to take the last one only but in the events it willl call as many times the 
// calling function is written