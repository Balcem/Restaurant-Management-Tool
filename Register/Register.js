function validateForm() {
    var username = document.getElementById("username").value;
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var confirm_password = document.getElementById("confirm_password").value;

    // Username should contain only letters
    var usernameRegex = /^[a-zA-Z]+$/;
    if (!usernameRegex.test(username)) {
        alert("Username should contain only letters.");
      return false;
    }

    // Email should match a specific pattern
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Please enter a valid email address.");
      return false;
    }

    // Password should be at least 8 characters and contain specific characters (modify as needed)
    var passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
    if (password.length < 8 || !passwordRegex.test(password)) {
        alert("Password should be at least 8 characters and contain letters and numbers.");
      return false;
    }

    // Confirm password should match the original password
    if (password !== confirm_password) {
        alert("Passwords do not match.");
      return false;
    }

    // If all validation passes, allow form submission
    return true;
  }