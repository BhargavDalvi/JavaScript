function generateRandomNumber() {
    let randomNumber = Math.floor(Math.random() * 10000) + 1;
    document.getElementById("randomNumber").textContent = randomNumber;
}
