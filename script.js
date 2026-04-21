function loginUser(){

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "admin" && pass === "1234"){
        alert("Login Successful!");
        window.location.href = "home.html";
        return false;
    }
    else{
        alert("Invalid Login");
        return false;
    }
}