const fs = require('fs')

// const data = fs.readFileSync('./text.txt')
// console.log(data.toString());

// // as in js we have the window variable so in node js we have the global variable
// console.log(global);

fs.renameSync("text.txt", "ayesha.txt")