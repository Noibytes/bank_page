function login() {

    let accountNumber =
        document.getElementById("loginAccountNumber").value;

    let password =
        document.getElementById("loginPassword").value;


    // Check account number

    if (accountNumber == "") {

        alert("Please enter your account number");

        return;
    }


    // Check password

    if (password == "") {

        alert("Please enter your password");

        return;
    }


    // Get data from Local Storage

    let savedAccountNumber =
        localStorage.getItem("accountNumber");

    let savedPassword =
        localStorage.getItem("password");


    // Check login details

    if (
        accountNumber == savedAccountNumber &&
        password == savedPassword
    ) {

        alert("Login successful!");

        window.location.href = "home.html";

    }

    else {

        alert("Invalid account number or password");

    }

}


// Forgot Password

function forgotPassword() {

    alert("Please contact the bank to reset your password.");

}


// Go to Registration

function goToRegister() {

    alert("Opening registration page...");

    window.location.href = "registration.html";

}