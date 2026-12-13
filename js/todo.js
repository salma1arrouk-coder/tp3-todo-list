// ===== Sélection des éléments =====
const bienvenue = document.querySelector("#bienvenue");
const formTache = document.querySelector("#form-tache");
const inputTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

// ===== Étape 6 : accueillir l'utilisateur =====
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
  // Pas de nom : retour à la page de connexion
  window.location.href = "login.html";
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
}

// ===== Données =====
let taches = [];
let filtreActuel = "toutes"; // toutes, afaire ou terminees

// ===== Étape 7 : charger les tâches avec fetch =====
async function chargerTaches() {
  try {
    const reponse = await fetch("data/taches.json");
    if (!reponse.ok) {
      throw new Error("Erreur de chargement");
    }
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    message.classList.add("erreur");
    message.textContent = "Impossible de charger les tâches.";
  } finally {
    chargement.hidden = true;
  }
}

// ===== Étape 8 + 11 + 12 : afficher les tâches =====
function afficherTaches() {
  liste.innerHTML = "";

  // Étape 12 : garder seulement les tâches à afficher selon le filtre
  const tachesAffichees = taches.filter(tache => {
    if (filtreActuel === "afaire") return !tache.terminee;
    if (filtreActuel === "terminees") return tache.terminee;
    return true; // "toutes"
  });

  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");

    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    // L'index dans le tableau d'origine (utile à l'étape 10)
    caseACocher.dataset.index = taches.indexOf(tache);

    const span = document.createElement("span");
    span.textContent = tache.texte;

    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.append(caseACocher, span);
    liste.appendChild(li);
  });

  // Étape 11 : compter les tâches terminées avec reduce
  const nbTerminees = taches.reduce((total, t) => total + (t.terminee ? 1 : 0), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

// ===== Étape 9 : ajouter une tâche =====
formTache.addEventListener("submit", e => {
  e.preventDefault();

  const texte = inputTache.value.trim();
  if (texte === "") return; // champ vide : on ne fait rien

  // La tâche existe déjà ?
  const existe = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());

  if (existe) {
    message.classList.add("erreur");
    message.textContent = "Cette tâche existe déjà.";
  } else {
    taches.push({ texte: texte, terminee: false });
    inputTache.value = "";
    afficherTaches();
    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";
  }

  // On efface le message après 2 secondes
  setTimeout(() => {
    message.textContent = "";
    message.classList.remove("erreur");
  }, 2000);
});

// ===== Étape 10 : cocher une tâche (délégation d'événement) =====
liste.addEventListener("change", e => {
  if (e.target.type === "checkbox") {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

// ===== Étape 12 : filtrer les tâches =====
boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", () => {
    filtreActuel = bouton.dataset.filtre;

    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});

// ===== Lancement =====
if (username) {
  chargerTaches();
}
