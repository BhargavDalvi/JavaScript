let logIn = false;
let username;
let pass;
while(!logIn){
    username=window.prompt('enter username');
    pass= window.prompt('enter pass');
    if (username === "myusername" && pass === 'mypass'){
        logIn=true;
        console.log("you are successfully loggedIn");

    }
    else{
        console.log('please try again');
    }

}