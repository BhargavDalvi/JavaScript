//roll dice program

function rollDice(){
    const numOfDice = parseInt(document.getElementById("numOfDice").value, 10);
    const diceResult = document.getElementById("diceResult");
    const diceImages = document.getElementById("diceImages");
    const values = [];
    const images = [];
    for(let i=0;i<numOfDice;i++){
        const value = Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="diceImages/${value}.svg">`);


    }
    if (diceResult) {
        diceResult.textContent = `Dice: ${values.join(', ')}`;
    }
    if (diceImages) {
        diceImages.innerHTML = images.join('');
    }
        diceImages.innerHTML = images.join('');
    }





