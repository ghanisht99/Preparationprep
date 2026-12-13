console.log("Register JS file is connected");

let form = document.getElementById("registerForm");

console.log("Form found:", form);

form.addEventListener("submit", function(event) {

    console.log("Create Account button clicked");

    event.preventDefault();

    // Get student details
    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // Check password matching
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }

    // Get previously registered students
    let users = JSON.parse(localStorage.getItem("portalUsers")) || [];

    // Check duplicate email
    let existingUser = users.find(function(user) {
        return user.email === email;
    });

    if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
    }

    // Create student account
    let newUser = {
        name: name,
        email: email,
        password: password
    };

    // Save student details
    users.push(newUser);

    localStorage.setItem("portalUsers", JSON.stringify(users));

    alert("Registration successful! Please login.");

    // Redirect to login page
    window.location.href = "login.html";

});
