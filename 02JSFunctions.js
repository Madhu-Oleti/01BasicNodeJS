this.tax = 10;

var x = function(a,b){
    return a + b + this.tax;
}
console.log(x(10,20));

//----------- Anew syntax to write function - Arrow function
y = (a,b) => {
    return a + b + this.tax;
}
console.log(y(10,20));

// var myReuse = require("./reuse")

// var arr = ["apple","banana","cherry"];
// var arr2 = ["hyd","vizag","bnr"];

// myReuse.printf(arr);
// myReuse.removeItem(arr,0);
// myReuse.getCount(arr)
    
// myReuse.printf(arr);
// myReuse.printf(arr2);