
const mainPath = document.currentScript.src;
const root = mainPath.substring(0, mainPath.lastIndexOf("/") + 1);

if (!document.querySelector("link[rel='icon']")) {
    const favicon = document.createElement("link");

    favicon.rel = "icon";
    favicon.type = "image/png";
    favicon.href = root + "src/images/gv.png";

    document.head.appendChild(favicon);
}

const logo = document.querySelector(".logo");

if (logo && !logo.querySelector("img")) {
    const logoImage = document.createElement("img");

    logoImage.src = root + "src/images/gv.png";
    logoImage.alt = "GamesViewer";

    logo.textContent = "";
    logo.appendChild(logoImage);
}

const scripts = ["src/js/games.js"];

if (document.getElementById("current-game")) {
    scripts.push("src/js/carousel.js");
}

if (document.getElementById("contact-form")) {
    scripts.push("src/js/contact.js");
}

if (document.getElementById("agent-list")) {
    scripts.push("src/js/valorant.js");
}

for (let i = 0; i < scripts.length; i++) {
    const script = document.createElement("script");

    script.src = root + scripts[i];
    script.async = false;

    document.head.appendChild(script);
}

const backToTop = document.getElementById("back-to-top");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 200) {
            backToTop.hidden = false;
        } else {
            backToTop.hidden = true;
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

const navbar = document.querySelector(".navbar");

const savedTheme = localStorage.getItem("gamesviewer-theme") || "dark";

document.body.dataset.theme = savedTheme;

if (navbar) {
    const themeButton = document.createElement("button");

    themeButton.id = "theme-toggle";
    themeButton.type = "button";

    function updateThemeButton() {
        if (document.body.dataset.theme === "dark") {
            themeButton.textContent = "Passer au Clair";
            themeButton.setAttribute("aria-label", "Activer le thème clair");
            themeButton.setAttribute("aria-pressed", "false");
        } else {
            themeButton.textContent = "Passer au Sombre";
            themeButton.setAttribute("aria-label", "Activer le thème sombre");
            themeButton.setAttribute("aria-pressed", "true");
        }
    }

    updateThemeButton();

    themeButton.addEventListener("click", function () {
        if (document.body.dataset.theme === "dark") {
            document.body.dataset.theme = "light";
        } else {
            document.body.dataset.theme = "dark";
        }

        localStorage.setItem(
            "gamesviewer-theme",
            document.body.dataset.theme
        );

        updateThemeButton();
    });

    navbar.appendChild(themeButton);
}
