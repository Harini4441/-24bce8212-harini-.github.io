document.addEventListener("DOMContentLoaded", () => {
  const { profile, skillGroups, projects, experiences, certificates } = portfolioData;

  let activeCategory = "All";

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function renderProfile() {
    document.getElementById("hero-badge").textContent = profile.badge;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-subtitle").textContent = profile.subtitle;
    document.getElementById("hero-bio").textContent = profile.bio;

    const metaContainer = document.getElementById("hero-meta");
    const metaItems = [
      { label: "Reg No", value: profile.regNo },
      { label: "Degree", value: "B.Tech CSE" },
      { label: "University", value: profile.university },
    ];
    metaContainer.replaceChildren(
      ...metaItems.map((item) => {
        const pill = createEl("div", "meta-pill");
        pill.append(
          createEl("span", "meta-pill-label", item.label),
          createEl("span", "meta-pill-value", item.value)
        );
        return pill;
      })
    );

    const profileDetails = document.getElementById("profile-details");
    const detailRows = [
      { label: "Name", value: profile.name },
      { label: "Registration Number", value: profile.regNo },
      { label: "Program", value: profile.degree },
      { label: "Institution", value: profile.university },
      { label: "GitHub", value: profile.githubHandle },
    ];
    profileDetails.replaceChildren(
      ...detailRows.map((row) => {
        const wrapper = createEl("div", "profile-row");
        wrapper.append(
          createEl("dt", "", row.label),
          createEl("dd", "", row.value)
        );
        return wrapper;
      })
    );

    document.getElementById("footer-text").textContent =
      `© ${new Date().getFullYear()} ${profile.name} (${profile.regNo}) • ${profile.university}`;
  }

  function renderProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    const categories = ["All", ...new Set(projects.map((project) => project.category))];

    filterBar.replaceChildren(
      ...categories.map((category) => {
        const btn = createEl(
          "button",
          `filter-btn${category === activeCategory ? " active" : ""}`,
          category
        );
        btn.type = "button";
        btn.setAttribute("aria-pressed", String(category === activeCategory));
        btn.addEventListener("click", () => {
          activeCategory = category;
          renderProjectFilters();
          renderProjects();
        });
        return btn;
      })
    );
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtered =
      activeCategory === "All"
        ? projects
        : projects.filter((project) => project.category === activeCategory);

    grid.replaceChildren(
      ...filtered.map((project) => {
        const card = createEl("article", "project-card glass-card");

        const body = createEl("div");
        const top = createEl("div", "project-top");
        top.append(
          createEl("span", "category-chip", project.category),
          createEl("span", "project-year", project.year)
        );

        body.append(
          top,
          createEl("h3", "", project.title),
          createEl("p", "", project.description)
        );

        const tags = createEl("ul", "tag-list");
        project.tags.forEach((tag) => {
          tags.appendChild(createEl("li", "tag", tag));
        });

        card.append(body, tags);
        return card;
      })
    );
  }

  function renderExperience() {
    const grid = document.getElementById("experience-grid");
    grid.replaceChildren(
      ...experiences.map((item) => {
        const card = createEl("article", "experience-card glass-card");

        const header = createEl("div", "experience-header");
        const titleWrap = createEl("div");
        titleWrap.append(
          createEl("h3", "", item.role),
          createEl("div", "experience-org", item.organization)
        );
        header.append(titleWrap, createEl("span", "experience-period", item.period));

        const tags = createEl("ul", "tag-list");
        item.highlights.forEach((highlight) => {
          tags.appendChild(createEl("li", "tag", highlight));
        });

        card.append(header, createEl("p", "", item.description), tags);
        return card;
      })
    );
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    grid.replaceChildren(
      ...skillGroups.map((group) => {
        const card = createEl("article", "skill-group-card glass-card");
        card.append(
          createEl("h3", "", group.title),
          createEl("p", "skill-group-desc", group.description)
        );

        const list = createEl("ul", "skill-chips");
        group.items.forEach((skill) => {
          list.appendChild(createEl("li", "skill-chip", skill));
        });

        card.appendChild(list);
        return card;
      })
    );
  }

  function renderCertificates() {
    const grid = document.getElementById("certificates-grid");
    grid.replaceChildren(
      ...certificates.map((cert) => {
        const card = createEl("article", "certificate-card glass-card");

        const content = createEl("div");
        const headingText = cert.title.includes(cert.issuer)
          ? cert.title
          : `${cert.title} (${cert.issuer})`;
        content.append(
          createEl("span", "cert-issuer", cert.issuer),
          createEl("h3", "", headingText),
          createEl("p", "", cert.description)
        );

        const footer = createEl("div", "cert-footer", cert.credentialType);
        card.append(content, footer);
        return card;
      })
    );
  }

  function renderContactInfo() {
    const container = document.getElementById("contact-info");
    const heading = createEl("h3", "", "Direct Channels");
    const intro = createEl(
      "p",
      "",
      `Feel free to reach out to ${profile.name} (${profile.regNo}) for collaborations, coursework discussions, or engineering opportunities.`
    );

    const list = createEl("div", "contact-list");

    const emailItem = createEl("div", "contact-item");
    const emailMeta = createEl("div");
    const emailLink = createEl("a", "contact-item-value", profile.email);
    emailLink.href = `mailto:${profile.email}`;
    emailMeta.append(createEl("span", "contact-item-label", "Email"), emailLink);

    const copyBtn = createEl("button", "copy-btn", "Copy");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = "Copy";
        }, 1800);
      } catch {
        copyBtn.textContent = profile.email;
      }
    });
    emailItem.append(emailMeta, copyBtn);

    const githubItem = createEl("div", "contact-item");
    const githubMeta = createEl("div");
    const githubLink = createEl("a", "contact-item-value", profile.github);
    githubLink.href = profile.github;
    githubLink.target = "_blank";
    githubLink.rel = "noopener noreferrer";
    githubMeta.append(createEl("span", "contact-item-label", "GitHub"), githubLink);
    githubItem.append(githubMeta);

    const regItem = createEl("div", "contact-item");
    const regMeta = createEl("div");
    regMeta.append(
      createEl("span", "contact-item-label", "University & Reg No"),
      createEl("span", "contact-item-value", `${profile.university} • ${profile.regNo}`)
    );
    regItem.append(regMeta);

    list.append(emailItem, githubItem, regItem);
    container.replaceChildren(heading, intro, list);
  }

  function setupNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function setupContactForm() {
    const form = document.getElementById("contact-form");
    const status = document.getElementById("form-status");

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("contact-name").value.trim();
      const email = document.getElementById("contact-email").value.trim();
      const message = document.getElementById("contact-message").value.trim();

      if (!name || !email || !message) {
        status.textContent = "Please fill out your name, email, and message.";
        status.className = "form-status error";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;

      status.textContent = "Opening your email client with the composed message.";
      status.className = "form-status success";
      form.reset();
    });
  }

  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderExperience();
  renderSkills();
  renderCertificates();
  renderContactInfo();
  setupNavigation();
  setupContactForm();
});
