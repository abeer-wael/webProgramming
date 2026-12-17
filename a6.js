let form = document.getElementById("signupForm");
let username = document.getElementById("username");
let message = document.getElementById("message");
let submitBtn = document.getElementById("submitBtn");

username.addEventListener("keyup", function () {
    var value = username.value;
    var onlyLettersAndNumbers = /^[a-zA-Z0-9]+$/;

    // remove the old color before adding the new one
    message.classList.remove("text-red-500", "text-green-500");
    submitBtn.disabled = true;

    if (value.length < 5) {
        message.innerHTML = "Username must be at least 5 characters.";
        message.classList.add("text-red-500");
    } else if (!onlyLettersAndNumbers.test(value)) {
        message.innerHTML = "Username can only contain letters and numbers.";
        message.classList.add("text-red-500");
    } else {
        message.innerHTML = "Username is valid!";
        message.classList.add("text-green-500");
        submitBtn.disabled = false;
    }
});


form.addEventListener("submit", function (event) {
    event.preventDefault();
});
