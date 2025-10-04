//forEach - method used to iterate over the elements of an array and apply a specific function (callback) to each element 
//array.forEach(callback)
//element , index,array are provided



let numbers = [1,2,3,4,5];

// numbers.forEach(double);
// numbers.forEach(triple);
numbers.forEach(square);
numbers.forEach(display);


function double(element,index,array){
    array[index] = element*2;
}
function triple(element,index,array){
    array[index] = element*3;
}
function square(element,index,array){
    array[index] = Math.pow(element,2);
}

function display(element){
    console.log(element);

}

//example-2
let fruits = ["apple","banana","orange","kiwi"];

fruits.forEach(capitalize);
fruits.forEach(display);

function lowercase(element,index,array){
    array[index]= element.toLowercase();
}
function Uppercase(element,index,array){
    array[index]= element.toUppercase();
}
function capitalize(element,index,array){
    array[index]= element.charAt(0).toUppercase()+element.slice(1);
}
function display(element){
    console.log(element);
}