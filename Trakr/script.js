const burger = document.querySelector("#burger");
const menu = document.querySelector("#menu");
burger.addEventListener("click", () => menu.classList.toggle("ouverte"));
const bouton = document.querySelector("#theme");
bouton.addEventListener("click", () => document.body.classList.toggle("dark"));

// ---------- Recherche ----------
const recherche = document.querySelector("main input[type='search']");
if (recherche) {
  recherche.addEventListener("input", () => {
    const texte = recherche.value.toLowerCase();
    document.querySelectorAll("main article").forEach((carte) => {
      carte.hidden = !carte.textContent.toLowerCase().includes(texte);
    });
  });
}

// ---------- Ajouter ----------
const ajouter = document.querySelector("main button");
if (ajouter) {
  ajouter.addEventListener("click", () => {
    const nom = prompt("Nom de l'entreprise :");
    if (!nom) return;
    const poste = prompt("Poste :") || "À compléter";
    const ville = prompt("Ville :") || "À compléter";
    const modele = document.querySelector("main article");
    const carte = document.createElement("article");
    carte.className = modele ? modele.className : "";

    const titre = document.createElement(modele ? modele.querySelector("h2, h3").tagName : "h2");
    titre.textContent = nom;
    const boutonSupprimer = document.createElement("button");
    boutonSupprimer.textContent = "supprimer";
    const lignePoste = document.createElement("p");
    lignePoste.textContent = "Poste : " + poste;
    const ligneVille = document.createElement("p");
    ligneVille.textContent = "Ville : " + ville;
    carte.append(titre, boutonSupprimer, lignePoste, ligneVille);

    const liste = document.querySelector("main section > div") || document.querySelector("main section");
    liste.append(carte);
  });
}

// ---------- Supprimer ----------
const contenu = document.querySelector("main");
if (contenu) {
  contenu.addEventListener("click", (evenement) => {
    const boutonSupprimer = evenement.target.closest("article button");
    if (!boutonSupprimer) return;
    if (confirm("Supprimer cette carte ?")) {
      boutonSupprimer.closest("article").remove();
    }
  });
}

// ---------- cube swipe ----------
if (document.querySelector(".swiper")) {
  const swiper = new Swiper(".swiper", {
    effect: "cube",
    speed: 700,
    loop: true,
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" },
    keyboard: { enabled: true }
  });
}