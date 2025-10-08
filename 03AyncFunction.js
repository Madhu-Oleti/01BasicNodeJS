
let util = require('util');
let callmyFunction = util.promisify((ms, f) => setTimeout(f, ms));

console.log("Before Calling my Module ----->");
callmyFunction(3000).then(() => {
    console.log("I am the wait function");
});
console.log("After Calling my Module ----->");

// //An example of usingES6 syntax to make JS run synchronously
// const timerFunction = ms => new Promise(resolve => setTimeout(resolve, ms));

// const callmyFunction = () => {
//     return timerFunction(5000).then(()=>{
//         console.log("I am the wait function");
//     });
// }

// const myFunction = async () => {
//     console.log("Before Calling my Module ----->");
//     await callmyFunction();
//     console.log("After Calling my Module ----->");
// }

///--JS Asynchronous behavior
// const myFunction = () => {
//     console.log("Before Calling my Module ----->");
//     ///Synchronous code didnot wait second result for 5seconds
//     // setTimeout(() => {} ,5000);
//     //     console.log("After Calling my Module ----->");
//     setTimeout(function(){
//         console.log("After Calling my Module ----->");
//     } ,5000);
// }

//myFunction();