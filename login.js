
let form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get entered details
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    // Get registered students
    let users = JSON.parse(localStorage.getItem("portalUsers")) || [];

    // Find matching student
    let student = users.find(function(user) {
        return user.email === email && user.password === password;
    });

    // Check login result
    if (student) {

        alert("Login successful! Welcome " + student.name);

        // Save logged-in student details
        sessionStorage.setItem("loggedInUser", JSON.stringify({
            name: student.name,
            email: student.email
        }));

        // Open dashboard
        window.location.href = "dashboard.html";

    } else {

        alert("Invalid email or password. Please try again.");

    }

});
