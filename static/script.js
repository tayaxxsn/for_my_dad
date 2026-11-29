const button = document.querySelector("#greeting-button");
const greeting = document.querySelector("#greeting");
const snow = document.querySelector("#snow");

button.addEventListener("click", () => {
    greeting.classList.remove("hidden");
    button.remove();
});

// Создаём снежинки, которые непрерывно падают
for (let i = 0; i < 35; i++) {
    const flake = document.createElement("span");

    flake.className = "snowflake";
    flake.textContent = "❄";
    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${10 + Math.random() * 16}px`;
    flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
    flake.style.animationDuration = `${5 + Math.random() * 8}s`;
    flake.style.animationDelay = `${Math.random() * -13}s`;

    snow.appendChild(flake);
}