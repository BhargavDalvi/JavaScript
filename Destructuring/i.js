//destructuring - extract the values from arrays and object
//                then assign them to var
//                 [] - to perform array destructuring
//                 {} - to perform object destructuring

//ex-1
let a=1;
let b=2;
[a,b]=[b,a];
console.log(a);
console.log(b);

//ex-2
let colors=["red","white","black"];
let [firstcolor,secondcolor,thirdcolor]=colors;

//ex-3

function display({fN,lN,age}){
    console.log("name:${fN} ${lN}");
    console.log("age:${age}")

}
const Person1 = {
    fN:"bhargav",
    lN:"dalvi",
    age:19,

}
const Person2 = {
    fN:"shivam",
    lN:"dalvi",
    age:19,

}
display(Person1);


