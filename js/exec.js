// builds the exec page from EXEC_MEMBERS in exec-data.js
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector("#exec-grid");
  if (!grid || typeof EXEC_MEMBERS === "undefined") return;

  EXEC_MEMBERS.forEach((member) => {
    const card = document.createElement("article");
    card.className = "exec-card reveal";

    const photoWrap = document.createElement("div");
    photoWrap.className = "exec-photo-wrap";
    const img = document.createElement("img");
    img.src = member.image;
    img.alt = member.name;
    img.loading = "lazy";
    photoWrap.appendChild(img);

    const info = document.createElement("div");
    info.className = "exec-info";
    info.innerHTML = `
      <p class="exec-position">${member.position || "TBD"}</p>
      <h3>${member.name}</h3>
      <dl class="exec-meta">
        <div><dt>Major</dt><dd>${member.major || "TBD"}</dd></div>
        <div><dt>Hometown</dt><dd>${member.hometown || "TBD"}</dd></div>
      </dl>
    `;

    card.appendChild(photoWrap);
    card.appendChild(info);

    grid.appendChild(card);
  });
});
