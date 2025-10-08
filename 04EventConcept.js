//Simple Event Example

var events = require('events');

var madhu = new events.EventEmitter();

madhu.on('speak', () => {
    console.log("how are your folks!");
});

madhu.emit('speak');

//How to use events in Real-life

var utils = require('util');

var Person = function(name){
    this.name = name;
};

utils.inherits(Person, events.EventEmitter);

var madhu = new Person("Madhu");
var munni = new Person("Munni");

var people = [madhu, munni];

people.forEach(element => {
    element.on('talk', (msg) => {
        console.log(element.name + " says " + msg);
    });
});

madhu.emit('talk', 'Hey dudes!');
munni.emit('talk', 'Watsup Gals!!');