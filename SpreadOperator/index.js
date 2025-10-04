//spreadOperator = ... allows an iterable  such as an array or string to be expanded into seperate element

let number = [1,2,3,4,5,6];
let maximum = Math.max(...number);
let minimum = Math.min(...number);
console.log(maximum);

let username = "bhargav";
let letters = [...username].join("-");
console.log(letters);

