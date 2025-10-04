//this - reference to the  object where THIS is used 
// person.name= this.name;
const Person1 = {
    fN:"bhargav",
    lN:"dalvi",
    age : 19,
    USN : 84 ,
    isEmployed : true , 
    sayHello: function(){console.log(this.fN)},
    sayHi: () => console.log("hello,bhargav"),//here in arrow function 'this' will not work
    

}
const Person2 = {
    fN:"shivam",
    lN:"dalvi",
    age : 19,
    USN : 88 ,
    isEmployed : false , 
    sayHello: function(){console.log(this.fN)},
}
Person1.fN();
Person2.lN();

