/* S3K Auto Moto École — comportements de la page (sans dépendance). */
(function () {
  "use strict";

  /* ---------- Menu mobile : panneau latéral ---------- */
  var tiroir = document.getElementById("tiroir");
  var burger = document.getElementById("burger");
  var dernierFocus = null;

  function ouvrir() {
    dernierFocus = document.activeElement;
    tiroir.classList.add("ouvert");
    tiroir.setAttribute("aria-hidden", "false");
    burger.setAttribute("aria-expanded", "true");
    document.body.classList.add("tiroir-ouvert");
    var premier = tiroir.querySelector("nav a");
    if (premier) premier.focus();
  }
  function fermer() {
    tiroir.classList.remove("ouvert");
    tiroir.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    document.body.classList.remove("tiroir-ouvert");
    if (dernierFocus) dernierFocus.focus();
  }
  if (tiroir && burger) {
    burger.addEventListener("click", ouvrir);
    tiroir.querySelectorAll("[data-fermer], nav a, .btn").forEach(function (el) {
      el.addEventListener("click", fermer);
    });
    tiroir.addEventListener("keydown", function (e) {
      if (e.key === "Escape") fermer();
    });
  }

  /* ---------- Carte Google Maps chargée à la demande (RGPD) ---------- */
  var bouton = document.getElementById("afficher-carte");
  if (bouton) {
    bouton.addEventListener("click", function () {
      var zone = document.getElementById("carte-plan");
      var iframe = document.createElement("iframe");
      iframe.title = "Carte : 15 avenue André Diligent, Roubaix";
      iframe.src = "https://www.google.com/maps?q=15+avenue+Andr%C3%A9+Diligent,+59100+Roubaix&output=embed";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer-when-downgrade";
      zone.replaceChildren(iframe);
      zone.classList.add("chargee");
    });
  }

  /* ---------- Choix rapide de l'accueil → préremplit le formulaire ---------- */
  var choix = document.getElementById("choix-rapide");
  if (choix) {
    choix.addEventListener("submit", function (e) {
      e.preventDefault();
      var valeur = document.getElementById("choix-formation").value;
      var select = document.getElementById("formation");
      if (valeur && select) {
        var option = Array.prototype.find.call(select.options, function (o) { return o.text === valeur; });
        select.value = option ? option.value || option.text : "Permis moto";
      }
      document.getElementById("demande").scrollIntoView({ behavior: "smooth" });
      var nom = document.querySelector('#formulaire input[name="Nom"]');
      if (nom) setTimeout(function () { nom.focus({ preventScroll: true }); }, 400);
    });
  }

  /* ---------- Année du pied de page ---------- */
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = String(new Date().getFullYear());

  /* ---------- Envoi du formulaire sans quitter la page (Formspree) ---------- */
  var form = document.getElementById("formulaire");
  var statut = document.getElementById("statut");
  var envoyer = document.getElementById("envoyer");
  if (form && window.fetch && window.FormData) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      envoyer.disabled = true;
      envoyer.textContent = "Envoi en cours…";
      statut.className = "formulaire__statut";
      statut.textContent = "";
      fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) {
          if (!r.ok) throw new Error("Erreur " + r.status);
          form.reset();
          statut.className = "formulaire__statut ok";
          statut.textContent = "Merci ! Votre demande a bien été envoyée. Nous vous rappelons très vite.";
        })
        .catch(function () {
          statut.className = "formulaire__statut erreur";
          statut.textContent = "L'envoi n'a pas fonctionné. Appelez-nous au 03 20 53 31 73 ou écrivez à contact@s3k-automotoecole.fr.";
        })
        .then(function () {
          envoyer.disabled = false;
          envoyer.textContent = "Envoyer ma demande";
        });
    });
  }
})();
