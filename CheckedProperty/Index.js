const myCheckBox = document.getElementById("myCheckBox")
const visaBtn = document.getElementById("visaBtn");
const masterCardBtn = document.getElementById("masterCardBtn");
const amexBtn = document.getElementById("amexBtn");
const paypalBtn = document.getElementById("paypalBtn");
const mysubmit = document.getElementById("mysubmit");
const subResult = document.getElementById("subResult");
const paymentResult = document.getElementById("paymentResult");

mysubmit.onclick = function(){
    if(myCheckBox.cheked){
        subResult.textContent = 'You have subscribed';

    }
    else{
        subResult.textContent = 'You have not subscribed  ';

    }
    if (visaBtn.checked ){
        paymentResult.textContent = 'You are paying with visa';

    }
    else if(masterCardBtn.checked){
        paymentResult.textContent='You are paying with visa';

    }
    else if(amexBtn.checked){
        paymentResult.textContent='You are paying with amex';
        
    }
    else if(paypalBtn.checked){
        paymentResult.textContent='You are paying with paypal';
        
    }
    else{
        paymentResult.textContent='please select the payment option';

    }
}






