const EventEmitter = require('events');

const MyEmitter = new EventEmitter();

// MyEmitter.on("greet", (username)=>{
//     console.log(`Hello  ${username}`);
    
// })

// MyEmitter.emit('greet', "Ayesha Qureshi")


// but its the best idea to take a single arg as an obj


MyEmitter.on("greet", (args)=>{
    console.log(`Hello  ${args.name} and profession is ${args.prof}`);
    
})

MyEmitter.emit('greet',{name:"Ayesha Qureshi", prof: "Full stack"});  