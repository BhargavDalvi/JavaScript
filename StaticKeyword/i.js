//static keyword - keyword that defines properties or methods that belongs to class itself 
//                  rather than object created from that class(class owns anything static,not the object)

//Example-1
class MathUtil{
    static PI = 3.14;

    static getDiameter(radius){
        return radius*2;
    }
}
console.log(MathUtil.PI);
console.log(MathUtil.getDiameter);

//Example-2
class User{
    static userCount= 0;
    constructor(username){
        this.username=username;
        User.userCount++;

    }
    sayHello(){
        console.log("hello ,  my username is ${this.username}");


    }
}
const user1 = new User("bhargav");

console.log(User.username);
console.log(User.userCount);

username.sayHello();

