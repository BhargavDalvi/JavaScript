class Person{
    constructor(name,age,...address){
        this.name=name;
        this.age= age;
        this.address = new address(...address);
    }
}
class Address{
    constructor(street,city,country){
        this.street=street;
        this.city=city;
        this.country=country;

    }
}
const person1 = new Person("singham",10,"127sn","nashik","india");
const person2 = new Person("bahubali",13,"120sn","mahishmatisamrajya","india");

console.log(person1.address.name);