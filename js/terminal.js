(function () {
  "use strict";
  const { D, esc, qs, openContact } = window.UI;
  const out = qs("#out"), input = qs("#in"), past = [];
  let at = 0;
  const link = (h, t) => `<a href="${esc(h)}">${esc(t)}</a>`;
  const cmds = {
    help: () => "help, projects, open &lt;name&gt;, skills, certs, experience, resume, contact, clear",
    projects: () => D.projects.map((p) => link("project.html?id=" + p.id, p.id) + " : " + esc(p.summary)).join("<br>"),
    skills: () => esc(D.skills.map((s) => s.label).join(", ")),
    certs: () => D.certifications.map((c) => link("certifications.html?open=" + c.id, c.title)).join("<br>"),
    experience: () => D.experience.map((j) => esc(`${j.role} (${j.period})`)).join("<br>"),
    resume: () => link("assets/Rishaan-Kala-Resume.pdf", "Open the resume (PDF)"),
    contact: () => (openContact(), "Opening the contact form."),
    open: (name) => {
      const p = D.projects.find((x) => x.id === name);
      if (!p) return "No project with that name. Type projects to see them.";
      location.href = "project.html?id=" + p.id;
      return "Opening " + esc(p.title);
    },
  };
  function run(line) {
    const [name, arg] = line.trim().toLowerCase().split(/\s+/);
    if (!name) return;
    past.push(line);
    at = past.length;
    if (name === "clear") return (out.innerHTML = "");
    const res = Object.hasOwn(cmds, name) ? cmds[name](arg) : "Unknown command. Type help.";
    out.insertAdjacentHTML("beforeend", `<p><b>$ ${esc(line)}</b><br>${res}</p>`);
    out.scrollTop = out.scrollHeight;
  }
  qs("#cmd").addEventListener("submit", (e) => {
    e.preventDefault();
    run(input.value);
    input.value = "";
  });
  input.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    at = Math.max(0, Math.min(past.length, at + (e.key === "ArrowUp" ? -1 : 1)));
    input.value = past[at] || "";
  });
  qs("#quick").innerHTML = ["help", "projects", "skills", "certs"].map((c) => `<button class="btn sm" type="button">${c}</button>`).join("");
  qs("#quick").addEventListener("click", (e) => e.target.closest("button") && run(e.target.textContent));
  run("help");
})();
