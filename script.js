function signup() {

    let name = document.getElementById("name").value;
    let userid = document.getElementById("userid").value;
    let password = document.getElementById("password").value;

    if (name == "" || userid == "" || password == "") {
        alert("Please fill all details");
        return;
    }

    localStorage.setItem("username", name);
    localStorage.setItem("userid", userid);
    localStorage.setItem("password", password);

    alert("Account Created Successfully!");
}

function login() {

    let id = document.getElementById("loginid").value;
    let pass = document.getElementById("loginpass").value;

    let savedid = localStorage.getItem("userid");
    let savedpass = localStorage.getItem("password");

    if (id == savedid && pass == savedpass) {

        document.getElementById("message").innerHTML =
        "Login Successfully! Welcome " +
        localStorage.getItem("username");

    } else {

        document.getElementById("message").innerHTML =
        "Wrong User ID or Password";

    }
}