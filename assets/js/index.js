// Toggle Navigation in responsive mode
function toggleNav() {
  const nav = document.querySelector("nav");
  const imgButtonNav = document.querySelector("#img-button-nav");

  if (nav.style.display == "none") {
    nav.style.display = "flex";
    imgButtonNav.src = "./assets/images/x.svg";
    imgButtonNav.alt = "Icône fermer le menu";
  } else {
    nav.style.display = "none";
    imgButtonNav.src = "./assets/images/list.svg";
    imgButtonNav.alt = "Icône ouvrir le menu";
  }
}
