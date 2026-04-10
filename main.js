const heroes = [
  { name: "Gusion (K')", role: "assasin", img: "images/gusion.jpg" },
  { name: "Chou (Iori)", role: "fighter", img: "images/chou.jpg" },
  { name: "Guinevere (Athena)", role: "mag", img: "images/guinevere.jpg" },
  { name: "Valir", role: "mag", img: "images/valir.jpg" },
  { name: "Karina (Leona)", role: "assasin", img: "images/karina.jpg" },
  { name: "Dyyroth (Chris)", role: "fighter", img: "images/dyyroth.jpg" },
  { name: "Aurora (Kula)", role: "mag", img: "images/aurora.jpg" },
  { name: "Masha", role: "fighter", img: "images/masha.jpg" },
  { name: "Paquito", role: "fighter", img: "images/paquito.jpg" },
];

const heroWrapper = document.getElementById("hero-wrapper");
const filterContainer = document.getElementById("filter-container");

function showHeroes(list) {
  const html = list
    .map((hero) => {
      return `
      <div class="hero-card">
        <img src="${hero.img}" alt="${hero.name}">
        <div class="hero-info">
          <div class="hero-name">${hero.name}</div>
          <div class="hero-role">${hero.role}</div>
        </div>
      </div>
    `;
    })
    .join("");

  heroWrapper.innerHTML = html;
}

showHeroes(heroes);

filterContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-btn")) {
    document
      .querySelectorAll(".filter-btn")
      .forEach((btn) => btn.classList.remove("active"));
    e.target.classList.add("active");

    const selectedRole = e.target.getAttribute("data-role");

    if (selectedRole === "all") {
      showHeroes(heroes);
    } else {
      const filteredHeroes = heroes.filter((h) => h.role === selectedRole);
      showHeroes(filteredHeroes);
    }
  }
});
