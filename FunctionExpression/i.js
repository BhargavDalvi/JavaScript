//function expression - a way to define functions as values/variables

//instead of function declaring - function hello(){console.log("hello!");}
 
//example-1
setTimeout(function(){
    console.log("hello!")
},3000)               // 3sec

//example-2

const number = [1,2,3,5,6,7];
const square= number.map(function square(element){
    return Math.pow(element,2);
}
);

console.log(square);

//here you can use filter,reduce ,map etc methods



