const mytext = document.getElementById("mytext");
const mysubmit = document.getElementById("mysubmit");
const resultElement = document.getElementById("resultElement")
let age = 0;
mysubmit.onclick = function() {
    age=mytext.value;
    age=Number(age);


     if (age>100){
        resultElement.textContent = 'You are to old for this website ';
     }
     else if (age == 0){
        resultElement.textContent = 'You are not born yet ';

     }
     else if (age>=18){
        resultElement.textContent = 'You are adult';

     }
     else if(age<0){
        resultElement.textContent = 'age cant be less than 0 ';

     }
     else{
        resultElement.textContent = 'you must  be +18 to enter this website';

     }
	
}