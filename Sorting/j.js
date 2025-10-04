//ex.1
const number = [10,12,43,64,95,26,37];
number.sort((a,b)=>a-b);  //ascending order sort
console.log(number);

//ex.2
const People = [{name:"bahargav",age:23,gpa:5},
    {name:"bahubali",age:29,gpa:7},
    {name:"saaho",age:53,gpa:9}
]
People.sort((a,b)=>a.age-b.age); // => a.name.localeCompare(b.name);
console.log(People);

