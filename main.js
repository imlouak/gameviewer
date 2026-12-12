
const mainPath = document.currentScript.src;
const root = mainPath.substring(0, mainPath.lastIndexOf("/") + 1);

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
