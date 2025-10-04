//call back = function that passes an argument to another function

        // used to handle asynchronous operations
        //  1.reading a file
        //  2.network request
        //  3.interacting with database
hello(goodbye);  //calling hello function followed by the goodbye function

function hello(callback){
    console.log("Hello!");
    callback();
}
function goodbye(){
    console.log("Good Bye");
}

//example-2

sum(displayConsole,2,4);

function sum(callback,x,y){
    let result = x+y;
    callback(result);
}
function displayConsole(result){
    console.log(result);
}
function displayPage(result){
    document.getElementById("myH1").textContent=result;

}