// Turns the content in data.js into HTML.
const fill = (id, html) => (document.getElementById(id).innerHTML = html);

const projectCard = (p) => `
  <article class="project">
    ${p.image ? `<img src="${p.image}" alt="${p.title} screenshot">` : ""}
    <div>
      <h3>${p.title}</h3>
      <p class="muted">${p.type}</p>
      <p>${p.description}</p>
      <ul class="tags">${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>
      <a href="${p.link}" target="_blank" rel="noopener">View code on GitHub</a>
    </div>
  </article>`;

document.getElementById("summary").textContent = data.summary;
fill("project-list", data.projects.map(projectCard).join(""));
fill("skill-list", Object.entries(data.skills)
  .map(([name, list]) => `<div><dt>${name}</dt><dd>${list}</dd></div>`).join(""));
fill("education-list", data.education.map((e) => `<li>${e}</li>`).join(""));
fill("contact-list", Object.entries(data.contacts)
  .map(([name, url]) => `<a class="btn ghost" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(""));
