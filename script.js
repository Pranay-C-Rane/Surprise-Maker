
// =====================================
// FRIENDSHIP SURPRISE WEBSITE
// =====================================

// Screen navigation
const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");
}

// Start button
document.getElementById("startBtn").addEventListener("click", () => {
    showScreen("mystery");
});

// Gift opening
const gift = document.getElementById("gift");
const openBtn = document.getElementById("openBtn");

openBtn.addEventListener("click", () => {

    openBtn.disabled = true;
    openBtn.textContent = "Opening your surprise... ✨";

    gift.classList.add("open");

    setTimeout(() => {
        showScreen("surprise");
        createConfetti();
    }, 1100);

});

// Final surprise
document.getElementById("finalBtn").addEventListener("click", () => {
    showScreen("final");
    createConfetti();
});

// Replay
document.getElementById("replayBtn").addEventListener("click", () => {

    gift.classList.remove("open");

    openBtn.disabled = false;
    openBtn.textContent = "Don't Open This 👀";

    showScreen("welcome");
});

// =====================================
// BACKGROUND STARS
// =====================================

const starsContainer = document.getElementById("stars");

for (let i = 0; i < 90; i++) {

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";

    star.style.animationDelay = Math.random() * 3 + "s";

    starsContainer.appendChild(star);
}

// =====================================
// CONFETTI EFFECT
// =====================================

function createConfetti() {

    const colors = [
        "#ff80c8",
        "#d88aff",
        "#ffffff",
        "#ffe28a",
        "#a8e6ff"
    ];

    const container = document.getElementById("confetti");

    for (let i = 0; i < 90; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 1.5 + "s";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}

console.log("Friendship Surprise Website Loaded Successfully!");