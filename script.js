// ================================
// SKY SHUTING 2.0 WEBSITE SCRIPT
// ================================

// ------------------------------
// LANGUAGE SYSTEM
// ------------------------------

const translations = {
    en: {
        home: "Home",
        description: "Description",
        comingSoon: "Coming Soon",
        playGame: "Play Game",
        heroTitle: "Sky Shuting",
        descTitle: "About The Game",
        descText:
        "Sky Shuting 2.0 is an action-packed Roblox shooter with dynamic gameplay, cinematic battles and futuristic combat.",
        gameLink: "Play on Roblox",
        devLink: "Developer Profile",
        coming: "Coming Soon",
        language: "Language"
    },

    ua: {
        home: "Головна",
        description: "Опис",
        comingSoon: "Скоро",
        playGame: "Грати",
        heroTitle: "Sky Shuting",
        descTitle: "Про гру",
        descText:
        "Sky Shuting 2.0 — це динамічний шутер у Roblox з кінематографічними битвами та футуристичним стилем.",
        gameLink: "Грати в Roblox",
        devLink: "Профіль розробника",
        coming: "Скоро",
        language: "Мова"
    },

    ru: {
        home: "Главная",
        description: "Описание",
        comingSoon: "Скоро",
        playGame: "Играть",
        heroTitle: "Sky Shuting",
        descTitle: "Об игре",
        descText:
        "Sky Shuting 2.0 — это динамичный Roblox-шутер с кинематографическими сражениями и футуристическим стилем.",
        gameLink: "Играть в Roblox",
        devLink: "Профиль разработчика",
        coming: "Скоро",
        language: "Язык"
    },

    pl: {
        home: "Strona główna",
        description: "Opis",
        comingSoon: "Wkrótce",
        playGame: "Zagraj",
        heroTitle: "Sky Shuting",
        descTitle: "O grze",
        descText:
        "Sky Shuting 2.0 to dynamiczna strzelanka Roblox z kinowymi bitwami i futurystycznym stylem.",
        gameLink: "Graj w Roblox",
        devLink: "Profil dewelopera",
        coming: "Wkrótce",
        language: "Język"
    }
};

const languageSelect = document.getElementById("language-select");

function setLanguage(lang) {
    document.querySelectorAll("[data-lang]").forEach(element => {
        const key = element.dataset.lang;

        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    localStorage.setItem("language", lang);
}

languageSelect.addEventListener("change", e => {
    setLanguage(e.target.value);
});

const savedLanguage = localStorage.getItem("language") || "en";
languageSelect.value = savedLanguage;
setLanguage(savedLanguage);

// ------------------------------
// SMOOTH SCROLL
// ------------------------------

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({
            behavior: "smooth"
        });
    });
});

// ------------------------------
// REVEAL ANIMATION
// ------------------------------

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
    const windowHeight = window.innerHeight;

    revealElements.forEach(el => {
        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
            el.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ------------------------------
// PARALLAX EFFECT
// ------------------------------

window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    document.querySelectorAll(".parallax").forEach(layer => {
        const speed = layer.dataset.speed || 0.3;

        layer.style.transform =
        `translateY(${scrollY * speed}px)`;
    });
});

// ------------------------------
// FLOATING BADGES ANIMATION
// ------------------------------

const cards = document.querySelectorAll(".floating-card");

cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.4}s`;
});

// ------------------------------
// AFK EFFECT
// ------------------------------

let inactivityTime;
const afkOverlay = document.getElementById("afk67");

function resetAFKTimer() {
    clearTimeout(inactivityTime);

    afkOverlay.classList.remove("show");

    inactivityTime = setTimeout(() => {
        afkOverlay.classList.add("show");
    }, 45000); // 45 seconds AFK
}

["mousemove", "keydown", "scroll", "click"]
.forEach(event => {
    document.addEventListener(event, resetAFKTimer);
});

resetAFKTimer();

// ------------------------------
// GLITCH EFFECT
// ------------------------------

function randomGlitch() {
    const glitchItems =
    document.querySelectorAll(".glitch");

    glitchItems.forEach(item => {
        item.classList.add("glitch-active");

        setTimeout(() => {
            item.classList.remove("glitch-active");
        }, 300);
    });

    const randomTime =
    Math.random() * 5000 + 3000;

    setTimeout(randomGlitch, randomTime);
}

randomGlitch();

// ------------------------------
// PARTICLES EFFECT
// ------------------------------

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

for (let i = 0; i < 100; i++) {
    particles.push({
        x: Math.random() * canvas.width,
                   y: Math.random() * canvas.height,
                   radius: Math.random() * 3,
                   speed: Math.random() * 1.2,
                   opacity: Math.random()
    });
}

function animateParticles() {
    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(
            p.x,
            p.y,
            p.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
        `rgba(0,255,255,${p.opacity})`;

        ctx.fill();

        p.y -= p.speed;

        if (p.y < 0) {
            p.y = canvas.height;
            p.x = Math.random() * canvas.width;
        }
    });

    requestAnimationFrame(animateParticles);
}

animateParticles();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ------------------------------
// OPEN GAME BUTTON
// ------------------------------

const playButton =
document.getElementById("play-btn");

if (playButton) {
    playButton.addEventListener("click", () => {
        window.open(
            "https://www.roblox.com/games/82581043357126/Sky-shuting-2-0",
            "_blank"
        );
    });
}

// ------------------------------
// CINEMATIC PAGE TRANSITIONS
// ------------------------------

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

// ------------------------------
// HOVER GLOW EFFECT
// ------------------------------

document.querySelectorAll(".hover-glow")
.forEach(item => {
    item.addEventListener("mousemove", e => {
        const rect =
        item.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        item.style.setProperty("--x", `${x}px`);
        item.style.setProperty("--y", `${y}px`);
    });
});

// ------------------------------
// NOISE / INTERFERENCE EFFECT
// ------------------------------

setInterval(() => {
    document.body.classList.add("noise");

    setTimeout(() => {
        document.body.classList.remove("noise");
    }, 100);
}, 7000);
