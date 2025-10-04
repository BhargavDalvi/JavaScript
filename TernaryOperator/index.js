
let age;
document.getElementById("btn").onclick = function() {
    age = document.getElementById("age").value;
    let result = (age >= 18) ? "You are eligible to vote" : "You are not eligible to vote";
    document.getElementById("result").textContent = result;
}

