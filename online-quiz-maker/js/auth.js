function register() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("All fields required");
        return;
    }

    localStorage.setItem(user, pass);
    alert("Registration successful");
    window.location.href = "login.html";
}

function login() {
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;

    if (localStorage.getItem(user) === pass) {
        localStorage.setItem("loggedUser", user);
        window.location.href = "index.html";
    } else {
        alert("Invalid credentials");
    }
}

function logout() {
    localStorage.removeItem("loggedUser");
    window.location.href = "login.html";
}
