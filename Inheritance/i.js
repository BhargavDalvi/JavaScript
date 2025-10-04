class animal{
    alive = true;
    eat(){
        console.log("this ${this.name} is eating");
    }
    sleep(){
        console.log("this ${this.name} is sleeping");
    }
}
class rabbit extends animal{
    name="bunny";
    alive = true;
    eat(){
        console.log("this ${this.name} is eating");
    }
    sleep(){
        console.log("this ${this.name} is sleeping");
    }

}
class fish extends animal{
    name="shark";
    alive = true;
    eat(){
        console.log("this ${this.name} is eating");
    }
    sleep(){
        console.log("this ${this.name} is sleeping");
    }
    
}
const Rabbit = new rabbit();
const Fish = new fish();

console.log(fish.alive);
rabbit.eat();
