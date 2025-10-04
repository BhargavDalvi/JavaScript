// rest parameters=(...rest) allow a function work with a variable number of arguments by bundling them into an array

//spread = expands an array into a seperate element
//rest = bundles seperate element into array

//Example-1

function openfridge(...foods){ //btw here foods is an array 
    console.log(...foods);
}
function getfood(...foods){
    return foods;
}
const food1 = "pizza";
const food2 = "burger";
const food3= "fries";
// openfridge(food1,food2,food3);
const foods = getfood(food1,food2,food3);
console.log(foods)


//Example-2

function sum(...numbers){   //btw here numbers is an array
    let result=0;
    for (let number of numbers){
        result+=number;

    }
    return result;

}
const total = sum(1,2,3,4,5);
console.log("your total is $${total}");

//Example-3

function getAverage(...numbers){   //btw here numbers is an array
    let result=0;
    for (let number of numbers){
        result+=number;

    }
    return result/numbers.length;

}
const Total = getAverage(1,2,3,4,5);
console.log("your total is $${Total}");

//Example-4
function combineString(...Strings){
    return Strings.join(" ");
}
const fullname = combineString("hello ","MR.","Bhargav","Dalvi");
console.log(fullname);