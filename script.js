(() => {
  const content = window.siteContent || { writing: [], journey: [], now: { updated: "", items: [] } };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);

  const writingList = document.getElementById("writing-list");
  if (content.writing.length) {
    writingList.innerHTML = content.writing.map((post) => `
      <article class="writing-item">
        <span class="writing-date">${escapeHtml(post.date)}</span>
        <div><h3>${escapeHtml(post.title)}</h3><p>${escapeHtml(post.description)}</p></div>
        ${post.url ? `<a class="writing-open" href="${escapeHtml(post.url)}" aria-label="Read ${escapeHtml(post.title)}">↗</a>` : ""}
      </article>
    `).join("");
  } else {
    writingList.innerHTML = '<p class="empty-note">STAY PRAYED UP</p>';
  }

  document.getElementById("timeline").innerHTML = content.journey.map((item) => `
    <article class="timeline-item">
      <span class="timeline-date">${escapeHtml(item.date)}</span>
      <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p></div>
    </article>
  `).join("");

  document.getElementById("now-updated").textContent = `LAST UPDATED · ${content.now.updated}`;
  document.getElementById("now-grid").innerHTML = content.now.items.map((item, index) => `
    <article class="now-card">
      <span class="now-number">0${index + 1}</span>
      <p class="eyebrow">${escapeHtml(item.label)}</p>
      <p>${escapeHtml(item.text)}</p>
    </article>
  `).join("");

  document.getElementById("year").textContent = new Date().getFullYear();

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("primary-nav");
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }
  });
})();
