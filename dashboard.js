let userData = JSON.parse(sessionStorage.getItem("loggedInUser"));

if (!userData) {

    window.location.href = "login.html";

} else {
    document.getElementById("welcomeMessage").textContent =
        "Welcome, " + userData.name + "!";
}