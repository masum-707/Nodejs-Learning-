// console.log("Hello Node.js!");

// const name = "Masum";

// console.log(`Welcome,${name}`);
// console.log(process.version);
// console.log(process.platform);
// console.log(process.arch);

//blocking
// const fs = require("node:fs");

// console.log("Start");

// const data = fs.readFileSync("data.txt", "utf8");

// console.log(data);

// console.log("End");

//non blocking
// const fs = require("node:fs");

// console.log("Start");

// fs.readFile("data.txt", "utf8", (error, data) => {
//     if (error) {
//         console.log(error);
//         return;
//     }

//     console.log(data);
// });

// console.log("End");

// asynchronous example
// console.log("A");

// setTimeout(() => {
//     console.log("B");
// }, 1000);

// console.log("C");

// microtask queue check

// console.log("Start");//1st

// setTimeout(() => {  //5th
//     console.log("Timer");
// }, 0);

// Promise.resolve().then(() => {   //4th
//     console.log("Promise");
// });

// process.nextTick(() => {  //3rd
//     console.log("Next Tick");
// });

// console.log("End");//2nd

//nested microtask
console.log("Start"); //1

Promise.resolve().then(() => {
  console.log("Promise 1");//4

  Promise.resolve().then(() => {
    console.log("Promise 2");//5
  });
});

process.nextTick(() => {
  console.log("NextTick 1");//3
});

console.log("End");//2
