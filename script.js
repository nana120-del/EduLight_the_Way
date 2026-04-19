function validateForm() {

    // so no old messages remain when the user resubmits the form
    document.getElementById("nameError").innerHTML = "";
    document.getElementById("birthError").innerHTML = "";
    document.getElementById("sexError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("confirmError").innerHTML = "";
    document.getElementById("subjectError").innerHTML = "";
    document.getElementById("learningError").innerHTML = "";
    document.getElementById("hoursError").innerHTML = "";
    document.getElementById("successMessage").innerHTML = "";

    // If any field fails this will be set to false
    let isValid = true;


    //  must not be empty and must have at least 2 characters
    let name = document.getElementById("fullName").value.trim();
    if (name.length < 2) {
        document.getElementById("nameError").innerHTML = "Full name must be at least 2 characters.";
        isValid = false;
    }

    // not be empty and user must be at least 13 years old
    let birthdate = document.getElementById("birthdate").value;
    if (birthdate === "") {
        document.getElementById("birthError").innerHTML = "Birthdate is required.";
        isValid = false;
    } else {
        // age calculation
        let age = new Date().getFullYear() - new Date(birthdate).getFullYear();
        if (age < 13) {
            document.getElementById("birthError").innerHTML = "You must be at least 13 years old.";
            isValid = false;
        }
    }

    //  must have at least one selected
    let sex = document.getElementsByName("sex");
    let sexSelected = false;
    for (let i = 0; i < sex.length; i++) {
        // loop checks each radio button
        if (sex[i].checked) {
            sexSelected = true; // set true if one is selected
        }
    }
    if (!sexSelected) {
        document.getElementById("sexError").innerHTML = "Please select your sex.";
        isValid = false;
    }

    //needs @ and .
    let email = document.getElementById("email").value.trim();
    if (email === "" || !email.includes("@") || !email.includes(".")) {
        document.getElementById("emailError").innerHTML = "Enter a valid email.";
        isValid = false;
    }

    //8–20 characters and contain only letters and numbers
    let username = document.getElementById("username").value.trim();
    let pattern = /^[a-zA-Z0-9]+$/; // regex pattern for letters and digits only

    // length
    if (username.length < 8 || username.length > 20) {
        document.getElementById("userError").innerHTML = "Username must be 8–20 characters.";
        isValid = false;
    }

    if (!pattern.test(username)) {
        document.getElementById("userError").innerHTML = "Username must contain only letters and numbers.";
        isValid = false;
    }

    let password = document.getElementById("password").value;

    // Min length
    if (password.length < 10) {
        document.getElementById("passError").innerHTML = "Password must be at least 10 characters.";
        isValid = false;
    }

    // uppercase letter
    if (!/[A-Z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password must include an uppercase letter.";
        isValid = false;
    }

    // lowercase letter
    if (!/[a-z]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password must include a lowercase letter.";
        isValid = false;
    }

    //number
    if (!/[0-9]/.test(password)) {
        document.getElementById("passError").innerHTML = "Password must include a number.";
        isValid = false;
    }

    // exactly match the password
    let confirm = document.getElementById("confirmPassword").value;
    if (confirm !== password) {
        document.getElementById("confirmError").innerHTML = "Passwords must match.";
        isValid = false;
    }

    // not be empty
    let subject = document.getElementById("subject").value;
    if (subject === "") {
        document.getElementById("subjectError").innerHTML = "Please choose a subject.";
        isValid = false;
    }

    //at least oneis checked
    let learning = document.getElementsByName("learning");
    let learningChecked = false;
    for (let i = 0; i < learning.length; i++) {
        if (learning[i].checked) {
            learningChecked = true;
        }
    }
    if (!learningChecked) {
        document.getElementById("learningError").innerHTML = "Select at least one learning preference.";
        isValid = false;
    }

    let hours = document.getElementsByName("hours");
    let hoursSelected = false;
    for (let i = 0; i < hours.length; i++) {
        if (hours[i].checked) {
            hoursSelected = true;
        }
    }
    if (!hoursSelected) {
        document.getElementById("hoursError").innerHTML = "Select study hours.";
        isValid = false;
    }


    // success is all valid 
    if (isValid) {
        document.getElementById("successMessage").innerHTML = "Signup successful!";
    }

    // true = submit false = stop
    return isValid;
}