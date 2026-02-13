let index = 0;
const cards = document.querySelectorAll(".card");
const music = document.getElementById("bgMusic");
const fireworks = document.getElementById("fireworks");
const heartBg = document.querySelector(".heart-bg");

function start() {
    music.play();
    next();
}

function next() {
    cards[index].classList.remove("active");
    index++;
    cards[index].classList.add("active");
}

function yes() {
    launchFireworks();
    next();
}

function moveNo() {
    const noBtn = document.querySelector(".no");
    const x = Math.random() * 150 - 75;
    const y = Math.random() * 150 - 75;
    noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

function toggleMusic() {
    music.paused ? music.play() : music.pause();
}

/* ❤️ Floating Hearts Generator */
setInterval(() => {
    const heart = document.createElement("span");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 8 + Math.random() * 6 + "s";
    heartBg.appendChild(heart);
    setTimeout(() => heart.remove(), 14000);
}, 600);

/* 🎆 Fireworks */
function launchFireworks() {
    fireworks.style.display = "block";
    for (let i = 0; i < 80; i++) {
        const spark = document.createElement("div");
        spark.className = "firework";
        spark.style.left = "50%";
        spark.style.top = "50%";
        spark.style.setProperty("--x", `${Math.random() * 400 - 200}px`);
        spark.style.setProperty("--y", `${Math.random() * 400 - 200}px`);
        fireworks.appendChild(spark);
        setTimeout(() => spark.remove(), 1000);
    }
}
