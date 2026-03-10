// 1. Diiwaangalinta
function registerUser() {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let pass = document.getElementById("regPassword").value;
    let msg = document.getElementById("regMessage");

    if (name === "" || email === "" || pass === "") {
        msg.style.color = "red";
        msg.innerText = "Fadlan buuxi meelaha bannaan!";
        return;
    }

    // Keydi xogta (LocalStorage)
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", pass);
    localStorage.setItem("userName", name);

    msg.style.color = "green";
    msg.innerText = "Waa lagu diiwaangaliyay! Hadda tag Login.";
}

// 2. Soo galka (Login)
function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let pass = document.getElementById("loginPassword").value;
    let msg = document.getElementById("loginMessage");

    let storedEmail = localStorage.getItem("userEmail");
    let storedPass = localStorage.getItem("userPassword");
    let storedName = localStorage.getItem("userName");

    if (email === storedEmail && pass === storedPass) {
        msg.style.color = "green";
        msg.innerText = "Soo dhawoow " + storedName + "! Si guul leh ayaad u gashay.";
    } else {
        msg.style.color = "red";
        msg.innerText = "Email ama Password waa khalad!";
    }
}