// script.js

// When the page loads, show a welcome message in the console
console.log("Bienvenue sur mon site web !");

// Example: When user clicks a menu link, show an alert
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", () => {
        alert("Vous avez cliqué sur : " + link.textContent);
    });
});

// Change the title color when clicked
const titre = document.querySelector(".titre");

titre.addEventListener("click", () => {
    titre.style.color = "#0077ff";
});
