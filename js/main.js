// Turns the content in data.js into HTML.
const fill = (id, html) => (document.getElementById(id).innerHTML = html);

// The first project is shown as the large featured card.
// Without a screenshot, the panel shows the project's tech as a file list.
const preview = (p) => p.image
  ? `<img src="${p.image}" alt="${p.title} screenshot">`
  : `<ul>${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>`;

const projectCard = (p) => `
  <article class="project">
    <div class="preview">
      <div class="bar"><i></i><i></i><i></i><span>${p.link.split("/").pop()}</span></div>
      ${preview(p)}
    </div>
    <div class="info">
      <p class="type">${p.type}</p>
      <h3>${p.title}</h3>
      <p class="muted">${p.description}</p>
      <a class="btn ghost" href="${p.link}" target="_blank" rel="noopener">View code</a>
    </div>
  </article>`;

document.getElementById("summary").textContent = data.summary;
fill("project-list", data.projects.map(projectCard).join(""));
fill("skill-list", Object.entries(data.skills)
  .map(([name, list]) => `<div><dt>${name}</dt><dd>${list}</dd></div>`).join(""));
fill("education-list", data.education.map((e) => `<li>${e}</li>`).join(""));
fill("contact-list", Object.entries(data.contacts)
  .map(([name, url]) => `<a class="btn ghost" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(""));
