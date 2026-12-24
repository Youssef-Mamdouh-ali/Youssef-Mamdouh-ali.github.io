// Turns the content in data.js into HTML.
const fill = (id, html) => (document.getElementById(id).innerHTML = html);

// Screenshots if the project has them, otherwise its tech as a list.
const preview = (p) => {
  const shots = (p.images || []).map((file) => `assets/projects/${p.folder}/${file}`);
  if (!shots.length) return `<ul>${p.tech.map((t) => `<li>${t}</li>`).join("")}</ul>`;
  const thumbs = shots.map((src, i) =>
    `<button type="button" data-src="${src}" aria-label="Screenshot ${i + 1}"><img src="${src}" alt=""></button>`).join("");
  return `<img class="main-shot" src="${shots[0]}" alt="${p.title} screenshot">
    ${shots.length > 1 ? `<div class="thumbs">${thumbs}</div>` : ""}`;
};

const projectCard = (p) => `
  <article class="project">
    <div class="preview${p.mobile ? " mobile" : ""}">
      <div class="bar"><i></i><i></i><i></i><span>${p.link.split("/").pop()}</span></div>
      ${preview(p)}
    </div>
    <div class="info">
      <p class="type">${p.type}</p>
      <h3>${p.title}</h3>
      <p class="muted">${p.description}</p>
      <div class="links">
        ${p.demo ? `<a class="btn" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>` : ""}
        <a class="btn ghost" href="${p.link}" target="_blank" rel="noopener">View code</a>
      </div>
    </div>
  </article>`;

document.getElementById("summary").textContent = data.summary;
fill("project-list", data.projects.map(projectCard).join(""));
document.getElementById("project-count").textContent = data.projects.length;
document.getElementById("freelance-count").textContent =
  data.projects.filter((p) => p.type.startsWith("Freelance")).length;
fill("skill-list", Object.entries(data.skills)
  .map(([name, list]) => `<div><dt>${name}</dt><dd>${list}</dd></div>`).join(""));
fill("education-list", data.education.map((e) => `<li>${e}</li>`).join(""));
fill("contact-list", Object.entries(data.contacts)
  .map(([name, url]) => `<a class="btn ghost" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(""));

// Clicking a thumbnail shows it as the large screenshot.
document.getElementById("project-list").addEventListener("click", (e) => {
  const thumb = e.target.closest("[data-src]");
  if (thumb) thumb.closest(".preview").querySelector(".main-shot").src = thumb.dataset.src;
});

// Clicking the large screenshot opens it full size; clicking anywhere closes it.
const lightbox = document.getElementById("lightbox");
document.getElementById("project-list").addEventListener("click", (e) => {
  if (!e.target.matches(".main-shot")) return;
  const img = lightbox.querySelector("img");
  img.src = e.target.src;
  img.alt = e.target.alt;
  lightbox.showModal();
});
lightbox.addEventListener("click", () => lightbox.close());
