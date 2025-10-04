// arrow function - a concise way to write function expression
//                   good for simple functions that you can use once (parameters) => some code

//example-1
const hello = (name,age ) => {console.log("hello ${name}")
                                console.log("i am ${age} years old")
};

hello("bhargav",19);

//example-2
setTimeout( () => console.log("hello bhargav!"),3000);

//example -3
const numbers = [1,2,3,4,5];
const square = numbers.map((element) => Math.pow(element,2)); //again u can use reduce,map,filter methods here..
console.log(square);   




