let balance = Number(localStorage.getItem("balance")) || 0;

// Deposit
function deposit() {

    let amount = Number(prompt("Enter deposit amount"));

    if (amount <= 0 || isNaN(amount)) {
        alert("Enter a valid amount");
        return;
    }

    balance = balance + amount;

    localStorage.setItem("balance", balance);

    document.getElementById("balance").innerText = balance;

    alert(
        "Deposit successful!\n" +
        "Deposited: ₹" + amount + "\n" +
        "Total Balance: ₹" + balance
    );
}


// Withdraw
function withdraw() {

    let amount = Number(prompt("Enter withdrawal amount"));

    if (amount <= 0 || isNaN(amount)) {
        alert("Enter a valid amount");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance!\nBalance: ₹" + balance);
        return;
    }

    balance = balance - amount;

    localStorage.setItem("balance", balance);

    document.getElementById("balance").innerText = balance;

    alert(
        "Withdrawal successful!\n" +
        "Withdrawn: ₹" + amount + "\n" +
        "Remaining Balance: ₹" + balance
    );
}


// Check Balance
function showBalance() {

    alert("Your Balance is ₹" + balance);

}


// Logout
function logout() {

    alert("Logged out successfully");

    window.location.href = "index.html";
}


// Show balance when page loads
document.getElementById("balance").innerText = balance;