//constructors = special methods for defining the properties and methods of an object

function car(model,make,year,color){
    this.make=make;
    this.model=model;
    this.year=year;
    this.color=color; 
    this.drive = function(){console.log("you drive the ${this.model}")};

}
const car1 = new car("ford","mustang","1920","blue");
const car2 = new car("clavis","kia","2025","blue");
const car3 = new car("mahindra","xuv7OO","1920","blue");

console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);
car1.drive();

console.log(car2.make);
console.log(car2.model);
console.log(car2.year);
console.log(car2.color);
car2.drive();

console.log(car3.make);
console.log(car3.model);
console.log(car3.year);
console.log(car3.color);
car3.drive();


