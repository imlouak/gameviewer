
const currentCard = document.getElementById("current-game");
const previousCard = document.getElementById("previous-game");
const nextCard = document.getElementById("next-game");

const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");

const gameTitle = document.getElementById("game-title");
const gameDescription = document.getElementById("game-description");
const gameLink = document.getElementById("game-link");

const splash = document.getElementById("splash");
const style = document.documentElement.style;

let currentIndex = 2;
let splashTimer;

function getGame(index) {
    if (index < 0) {
        index = games.length - 1;
    }

    if (index >= games.length) {
        index = 0;
    }

    return games[index];
}

function updateCard(image, game) {
    image.src = game.image;
    image.alt = game.name;
}

function updateCarousel() {
    const game = getGame(currentIndex);

    updateCard(previousCard, getGame(currentIndex - 1));
    updateCard(currentCard, game);
    updateCard(nextCard, getGame(currentIndex + 1));

    gameTitle.textContent = game.name;
    gameDescription.textContent = game.description;
    gameLink.href = game.page;

    document.body.dataset.game = game.id;

    style.setProperty("--accent", game.accent);
    style.setProperty("--text", game.text);
}

function startSplash(game) {
    clearTimeout(splashTimer);

    splash.innerHTML = "";
    splash.style.setProperty("--splash-color", game.background);
    splash.classList.add("splash-active");

    for (let x = 0; x < 2; x++) {
        for (let y = 0; y < 2; y++) {
            for (let i = 0; i < 2; i++) {
                const particle = document.createElement("span");

                particle.style.left = (x * 50 + Math.random() * 50) + "%";
                particle.style.top = (y * 50 + Math.random() * 50) + "%";

                splash.appendChild(particle);
            }
        }
    }

    splashTimer = setTimeout(function () {
        style.setProperty("--background", game.background);

        splash.classList.remove("splash-active");
        splash.innerHTML = "";
    }, 1400);
}

function changeGame(direction) {
    currentIndex = currentIndex + direction;

    if (currentIndex < 0) {
        currentIndex = games.length - 1;
    }

    if (currentIndex >= games.length) {
        currentIndex = 0;
    }

    updateCarousel();
    startSplash(games[currentIndex]);

    gameLink.classList.add("button-changing");
}

previousBtn.addEventListener("click", function () {
    changeGame(-1);
});

nextBtn.addEventListener("click", function () {
    changeGame(1);
});

gameLink.addEventListener("animationend", function () {
    gameLink.classList.remove("button-changing");
});

updateCarousel();

style.setProperty("--background", games[currentIndex].background);
