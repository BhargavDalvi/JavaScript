document.getElementById("dayInput").addEventListener("input", function() {
    let day = parseInt(this.value);
    let result = "";

switch(day){
    case 0:
        result = "Today is Sunday";
        break;
    case 1:
        result = "Today is Monday";
        break;
    case 2:
        result = "Today is Tuesday";
        break;
    case 3:
        result = "Today is Wednesday";
        break;
    case 4:
        result = "Today is Thursday";
        break;
    case 5:
        result = "Today is Friday";
        break;
    case 6:
        result = "Today is Saturday";
        break;
    default:
        document.getElementById("result").innerText="Invalid Day";
        break;
}

     document.getElementById("dayResult").innerText = result;
});

