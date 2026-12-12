const agents = {
    astra: {
        name: "Astra",
        role: "Contrôleur",
        description: "Elle possède des pouvoirs cosmiques."
    },
    breach: {
        name: "Breach",
        role: "Initiateur",
        description: "Il utilise des capacités sismiques."
    },
    brimstone: {
        name: "Brimstone",
        role: "Contrôleur",
        description: "Il dispose de technologies orbitales."
    },
    chamber: {
        name: "Chamber",
        role: "Sentinelle",
        description: "Il se distingue par son équipement personnalisé."
    },
    clove: {
        name: "Clove",
        role: "Contrôleur",
        description: "Clove possède des pouvoirs liés à l'immortalité."
    },
    cypher: {
        name: "Cypher",
        role: "Sentinelle",
        description: "Il possède des outils de surveillance."
    },
    deadlock: {
        name: "Deadlock",
        role: "Sentinelle",
        description: "Elle utilise des technologies à base de nanofibres."
    },
    fade: {
        name: "Fade",
        role: "Initiateur",
        description: "Elle possède des pouvoirs liés aux cauchemars."
    },
    gekko: {
        name: "Gekko",
        role: "Initiateur",
        description: "Il est accompagné de petites créatures."
    },
    harbor: {
        name: "Harbor",
        role: "Contrôleur",
        description: "Il possède des pouvoirs liés à l'eau."
    },
    hush: {
        name: "Hush",
        role: "Duelliste",
        description: "Elle possède des capacités de télékinésie."
    },
    iso: {
        name: "Iso",
        role: "Duelliste",
        description: "Il manipule une énergie protectrice."
    },
    jett: {
        name: "Jett",
        role: "Duelliste",
        description: "Elle contrôle le vent et se distingue par son agilité."
    },
    "kay-o": {
        name: "KAY/O",
        role: "Initiateur",
        description: "C'est un robot capable de neutraliser des pouvoirs."
    },
    killjoy: {
        name: "Killjoy",
        role: "Sentinelle",
        description: "Elle est spécialisée dans la robotique."
    },
    miks: {
        name: "Miks",
        role: "Contrôleur",
        description: "Il possède des capacités liées au son."
    },
    neon: {
        name: "Neon",
        role: "Duelliste",
        description: "Elle possède des pouvoirs électriques."
    },
    omen: {
        name: "Omen",
        role: "Contrôleur",
        description: "Ce personnage mystérieux manipule les ombres."
    },
    phoenix: {
        name: "Phoenix",
        role: "Duelliste",
        description: "Il possède des pouvoirs liés au feu."
    },
    raze: {
        name: "Raze",
        role: "Duelliste",
        description: "Elle se distingue par son énergie et ses inventions."
    },
    reyna: {
        name: "Reyna",
        role: "Duelliste",
        description: "Elle possède des pouvoirs liés à l'énergie vitale."
    },
    sage: {
        name: "Sage",
        role: "Sentinelle",
        description: "Elle possède des capacités de soin et de résurrection."
    },
    skye: {
        name: "Skye",
        role: "Initiateur",
        description: "Elle utilise des pouvoirs inspirés de la nature."
    },
    sova: {
        name: "Sova",
        role: "Initiateur",
        description: "Il est spécialisé dans la reconnaissance."
    },
    tejo: {
        name: "Tejo",
        role: "Initiateur",
        description: "Il utilise des équipements technologiques."
    },
    veto: {
        name: "Veto",
        role: "Sentinelle",
        description: "Il possède des capacités liées à une mutation génétique."
    },
    viper: {
        name: "Viper",
        role: "Contrôleur",
        description: "Elle possède des capacités chimiques."
    },
    vyse: {
        name: "Vyse",
        role: "Sentinelle",
        description: "Elle manipule le métal liquide."
    },
    waylay: {
        name: "Waylay",
        role: "Duelliste",
        description: "Elle possède des pouvoirs liés à la lumière."
    },
    yoru: {
        name: "Yoru",
        role: "Duelliste",
        description: "Il peut manipuler les dimensions."
    }
};

const agentList = document.getElementById("agent-list");
const agentImage = document.getElementById("agent-image");
const agentName = document.getElementById("agent-name");
const agentRole = document.getElementById("agent-role");
const agentDescription = document.getElementById("agent-description");

const agentPath = "../../images/valorant/agents/";

function showAgent(id) {
    const agent = agents[id];

    agentImage.src = agentPath + id + "-icon.png";
    agentImage.alt = agent.name;

    agentName.textContent = agent.name;
    agentRole.textContent = agent.role;
    agentDescription.textContent = agent.description;

    const buttons = agentList.querySelectorAll("button");

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("selected");
    }

    document.getElementById("agent-" + id).classList.add("selected");
}

for (const id in agents) {
    const button = document.createElement("button");
    const image = document.createElement("img");
    const name = document.createElement("span");

    button.type = "button";
    button.className = "agent-card";
    button.id = "agent-" + id;

    image.src = agentPath + id + "-icon.png";
    image.alt = agents[id].name;

    name.textContent = agents[id].name;

    button.appendChild(image);
    button.appendChild(name);

    button.addEventListener("click", function () {
        showAgent(id);
    });

    agentList.appendChild(button);
}

showAgent("astra");
