
const form = document.getElementById("contact-form");

const fields = form.querySelectorAll(
    "input:not([type='hidden']):not([type='submit']), select, textarea"
);

const confirmation = document.createElement("p");

confirmation.className = "form-success";
confirmation.setAttribute("role", "status");
form.appendChild(confirmation);

form.noValidate = true;

function validateField(field) {
    const value = field.value.trim();
    const identity = (field.name + " " + field.id).toLowerCase();

    if (value === "") {
        return "Veuillez renseigner ce champ.";
    }

    if (field.type === "email" || identity.includes("email")) {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return "Veuillez saisir une adresse email valide.";
        }
    }

    if (
        identity.includes("nom") ||
        identity.includes("name")
    ) {
        if (/[0-9]/.test(value)) {
            return "Ce champ ne doit pas contenir de chiffres.";
        }
    }

    return "";
}

function showError(field, error, message) {
    error.textContent = message;

    if (message !== "") {
        field.classList.add("invalid-field");
        field.setAttribute("aria-invalid", "true");
    } else {
        field.classList.remove("invalid-field");
        field.removeAttribute("aria-invalid");
    }
}

const errors = [];

for (let i = 0; i < fields.length; i++) {
    const error = document.createElement("p");

    error.className = "form-error";
    error.id = "field-error-" + i;

    fields[i].after(error);
    fields[i].setAttribute("aria-describedby", error.id);

    errors.push(error);

    fields[i].addEventListener("input", function () {
        confirmation.textContent = "";

        if (errors[i].textContent !== "") {
            const message = validateField(fields[i]);

            showError(fields[i], errors[i], message);
        }
    });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let valid = true;

    confirmation.textContent = "";

    for (let i = 0; i < fields.length; i++) {
        const message = validateField(fields[i]);

        showError(fields[i], errors[i], message);

        if (message !== "") {
            valid = false;
        }
    }

    if (valid) {
        confirmation.textContent =
            "Votre formulaire a été validé avec succès.";

        form.reset();
    }
});
