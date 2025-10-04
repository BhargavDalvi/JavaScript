let prices = [500,450,330,420,460,40];

const total = prices.reduce(sum);

console.log("$${total}");

function sum(accumulator,element){ //(previous , next )
    return accumulator+element;

}
