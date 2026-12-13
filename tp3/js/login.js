// ===== Étape 1 : préparer le script =====
const formulaire = document.querySelector("#formulaire");
const inputUsername = document.querySelector("#username");
const inputPassword = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

// Renvoie true si le mot de passe contient au moins 8 caractères
const longueurValide = password => password.length >= 8;

// ===== Étape 2 : validation en direct du mot de passe =====
inputPassword.addEventListener("input", () => {
  if (!longueurValide(inputPassword.value)) {
    erreurPassword.textContent = "Le mot de passe doit contenir au moins 8 caractères.";
  } else {
    erreurPassword.textContent = "";
  }
});

// ===== Étape 3 : vérifier la saisie avec throw =====
function verifierSaisie(username, password) {
  if (username === "" || password === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

// ===== Étape 4 : simuler le serveur avec une Promise =====
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        resolve(username);
      } else {
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

// ===== Étape 5 : se connecter avec async / await =====
formulaire.addEventListener("submit", async e => {
  e.preventDefault(); // empêche le rechargement de la page

  const username = inputUsername.value.trim();
  const password = inputPassword.value;

  message.classList.remove("erreur");
  message.textContent = "";

  try {
    verifierSaisie(username, password);
    bouton.disabled = true;
    message.textContent = "Connexion...";

    await verifierConnexion(username, password);

    // Connexion réussie : on va vers la page des tâches
    window.location.href = `todo.html?username=${encodeURIComponent(username)}`;
  } catch (erreur) {
    message.classList.add("erreur");
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
});
