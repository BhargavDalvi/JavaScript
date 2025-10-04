const PI = 3.14;

function calculateArea() {
    let radius = document.getElementById("radius").value;
    let area = PI * radius * radius;
    document.getElementById("result").innerText = "Area: " + area;
}
