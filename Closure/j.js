//closure -  a function defined inside of another function, the inner function has access to the var. 
//           and scope of the outer function

function createCounter(){               // this function is the main closure
    let count=0;

function increment(){
    count++;
    console.log("count increased to ${count}");
    
}
return{increment};
}
const counter = createCounter();
counter.increment();  //1
counter.increment();  //2


//closure for a game
function createGame(){
    let score=0;
function increaseScore(points){
    score+=points;
    console.log("+${points}pts")
}
function decreaseScore(points){
    score-=points;
    console.log("-${points}pts")
}
function getScore(){
    return score;

}
return {increaseScore,decreaseScore,getScore};
}
const Game= createGame();

Game.increaseScore(10);
Game.decreaseScore(2);
console.log("the final score is ${game.getScore()} pts")
