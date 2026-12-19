
console.log("JavaScript is working successfully!");


const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "Python",
    "Problem Solving",
    "Web Development"
];

const skillsList = document.getElementById("skills-list");

skills.forEach(function(skill) {
    const listItem = document.createElement("li");

    listItem.textContent = skill;

    skillsList.appendChild(listItem);
});



const darkModeButton = document.getElementById("dark-mode");

darkModeButton.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");
});



const likeButtons = document.querySelectorAll(".like-button");

likeButtons.forEach(function(button) {
    let count = 0;

    button.addEventListener("click", function() {
        count++;

        button.querySelector("span").textContent = count;
    });
});



const contactForm = document.getElementById("contact-form");

const successMessage = document.getElementById("success-message");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        successMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (message.length < 10) {
        successMessage.textContent = "Message must be at least 10 characters.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        successMessage.textContent = "Please enter a valid email address.";
        return;
    }

    successMessage.textContent =
        "Thank you, " + name + "! Your form was validated successfully.";

    contactForm.reset();
});



