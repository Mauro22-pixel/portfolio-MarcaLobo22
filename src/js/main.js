import { projects } from "./projects.js";

console.log("JS cargado correctamente");

const grid = document.getElementById("portfolioGrid");

projects.forEach(project => {
  const card = document.createElement("article");
  card.classList.add("project-card");

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <h3>${project.title}</h3>
    <p>${project.description}</p>
  `;

  grid.appendChild(card);
});
