// function happyBday(username,age){
//     console.log("happy birthday ${username}");
//     console.log("you are now ${age} years old");
// }
// happyBday("bhargav",19);

function Add(x,y){
    return x+y;

}
function Sub(x,y){
    return x-y;

}
function Div(x,y){
    return x/y;

}
function Mul(x,y){
    return x*y;

}
function isEven(number){
    if(number%2 == 0){
        return true;
    }
    else{
        return false;
    }
}

console.log(Add(3,4));
console.log(Sub(3,4));
console.log(Mul(3,4));
console.log(Div(3,4));
console.log(isEven(13));
