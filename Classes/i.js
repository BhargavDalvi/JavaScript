//classes - provide a more structured and cleaner way to work with the objects compared to traditional constructors func.

class Product{
    constructor (name,price){
        this.name= name;
        this.price=price;

    }
    displayProduct(){
        console.log("product :${this.name}");
        console.log("price :${this.price}");

    }
    calculateTotal(salesTax){
        return this.price+(this.price*salesTax);


    }

}
const salesTax = 0.05;


const product1 = new Product("shirt",19);
const product2 = new Product("shirt2",19.9);

product1.displayProduct();
product2.displayProduct();

const Total = product1.calculateTotal(salesTax); //use product2 ,product3,etc
console.log("total price(with tax) : ${Total}");



