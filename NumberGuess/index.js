const minNum=1;
const maxNum=100;
const Ans= Math.floor(Math.random()*(maxNum-minNum+1));

let attempt=0;
let guess;
let running = true;
while(running){
    guess = window.prompt('guess the number ${minNum} - ${maxNum} ');
    guess = Number(guess);
    console.log(typeof guess,guess);
    if(isNaN(guess)){
        window.alert('Enter a valid Number');
    }
    else if (guess<minNum || guess>maxNum){
        window.alert('Enter a valid Number')

    }
    else{
        attempt++;
        if(guess<Ans){
            Window.alert("Too Low");
        }
        else if (guess>Ans){
            window.alert("too high");

        }else{
            window.alert("Correct!,the answer was ${Ans} ");
            running=false;
            
        }
    }
}