function register() {

    let username =
        document.getElementById("username").value;

    let accountNumber =
        document.getElementById("accountNumber").value;

    let password =
        document.getElementById("password").value;


    // Check username

    if (username == "") {

        alert("Please enter username");

        return;
    }


    // Check account number

    if (accountNumber == "") {

        alert("Please enter account number");

        return;
    }


    // Check password

    if (password == "") {

        alert("Please enter password");

        return;
    }


    // Store registration data

    localStorage.setItem("username", username);

    localStorage.setItem(
        "accountNumber",
        accountNumber
    );

    localStorage.setItem(
        "password",
        password
    );


    // Set initial balance

    localStorage.setItem("balance", 0);


    // Success message

    alert("Registration successful!");


    // Go to login page

    window.location.href = "login.html";

}


// SIGN IN BUTTON

function goToLogin() {

    window.location.href = "login.html";

}