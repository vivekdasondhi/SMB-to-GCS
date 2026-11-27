const DEFAULT_RESUME = {
  name: "Alex Morga",
  title: "Senior Software Engineer & Systems Architect",
  summary:
    "Engineer with 7+ years of experience designing resilient distributed systems, developer tooling, and clean user interfaces. Focused on measurable reliability, pragmatic architecture, and mentoring high-performing teams.",
  contacts: [
    { label: "alex.morgan@example.com", href: "mailto:alex.morgan@example.com" },
    { label: "San Francisco, CA", href: null },
    { label: "github.com/alexmorgan", href: "https://github.com" },
    { label: "linkedin.com/in/alexmorgan", href: "https://linkedin.com" }
  ],
  experience: [
    {
      period: "2023 — Present",
      role: "Staff Software Engineer",
      company: "Northstar Cloud",
      bullets: [
        "Architected a multi-region event ingestion pipeline processing 1.4M events/sec with 99.99% availability.",
        "Reduced p99 API latency by 42% by introducing adaptive caching and connection pooling across core services.",
        "Mentored 8 engineers and led bi-weekly architecture design reviews."
      ]
    },
    {
      period: "2020 — 2023",
      role: "Senior Software Engineer",
      company: "Beacon Analytics",
      bullets: [
        "Built the real-time query builder UI and backend execution engine serving 12,000+ daily active analysts.",
        "Migrated monolithic deployment to containerized microservices, cutting release cycle time from 2 weeks to daily."
      ]
    },
    {
      period: "2018 — 2020",
      role: "Software Engineer",
      company: "Craftline Labs",
      bullets: [
        "Developed customer-facing billing and usage dashboards in TypeScript and React.",
        "Automated end-to-end integration testing in CI, eliminating 90% of regression hotfixes."
      ]
    }
  ],
  projects: [
    {
      title: "PulseTrace",
      linkLabel: "GitHub",
      link: "https://github.com",
      description:
        "Lightweight OpenTelemetry log and trace viewer for local development with zero external dependencies."
    },
    {
      title: "SchemaDiff",
      linkLabel: "Docs",
      link: "https://github.com",
      description:
        "CLI tool that validates PostgreSQL migrations against production query plans before deployment."
    }
  ],
  skills: [
    {
      group: "Languages",
      items: ["TypeScript", "Go", "Python", "SQL"]
    },
    {
      group: "Infrastructure & Data",
      items: ["Kubernetes", "PostgreSQL", "Redis", "Kafka", "Terraform"]
    },
    {
      group: "Frontend",
      items: ["React", "HTML/CSS", "Accessibility", "Design Systems"]
    }
  ],
  education: [
    {
      degree: "B.S. in Computer Science",
      school: "University of California, Berkeley",
      year: "2014 — 2018"
    }
  ]
};

const STORAGE_KEY = "resume_site_custom_json_v1";

const els = {
  name: document.getElementById("r-name"),
  title: document.getElementById("r-title"),
  summary: document.getElementById("r-summary"),
  contacts: document.getElementById("r-contacts"),
  experience: document.getElementById("r-experience"),
  projects: document.getElementById("r-projects"),
  skills: document.getElementById("r-skills"),
  education: document.getElementById("r-education"),
  statusDot: document.getElementById("resume-status-dot"),
  statusText: document.getElementById("resume-status-text"),
  resumeSheet: document.getElementById("resume-sheet"),
  pdfViewerCard: document.getElementById("pdf-viewer-card"),
  pdfIframe: document.getElementById("pdf-iframe"),
  pdfFilename: document.getElementById("pdf-filename"),
  pdfFilesize: document.getElementById("pdf-filesize"),
  pdfDownloadLink: document.getElementById("pdf-download-link"),
  viewPdfBtn: document.getElementById("view-pdf-btn"),
  closePdfBtn: document.getElementById("close-pdf-btn"),
  openUploadBtn: document.getElementById("open-upload-btn"),
  closeModalBtn: document.getElementById("close-modal-btn"),
  uploadModal: document.getElementById("upload-modal"),
  dropZone: document.getElementById("drop-zone"),
  fileInput: document.getElementById("file-input"),
  browseBtn: document.getElementById("browse-btn"),
  uploadFeedback: document.getElementById("upload-feedback"),
  downloadTemplateBtn: document.getElementById("download-template-btn"),
  resetDemoBtn: document.getElementById("reset-demo-btn"),
  printBtn: document.getElementById("print-btn"),
  themeToggle: document.getElementById("theme-toggle")
};

let currentPdfUrl = null;

function renderResume(data, isCustom = false) {
  document.title = `${data.name || "Resume"} — Resume`;
  els.name.textContent = data.name || "";
  els.title.textContent = data.title || "";
  els.summary.textContent = data.summary || "";

  // Contacts
  els.contacts.innerHTML = "";
  (data.contacts || []).forEach((c) => {
    const li = document.createElement("li");
    if (c.href) {
      const a = document.createElement("a");
      a.href = c.href;
      a.textContent = c.label;
      if (c.href.startsWith("http")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      li.appendChild(a);
    } else {
      li.textContent = c.label;
    }
    els.contacts.appendChild(li);
  });

  // Experience
  els.experience.innerHTML = "";
  (data.experience || []).forEach((item) => {
    const wrapper = document.createElement("div");
    wrapper.className = "exp-item";

    const period = document.createElement("div");
    period.className = "exp-period";
    period.textContent = item.period || "";

    const body = document.createElement("div");
    const role = document.createElement("h3");
    role.className = "exp-role";
    role.textContent = item.role || "";

    const company = document.createElement("p");
    company.className = "exp-company";
    company.textContent = item.company || "";

    const ul = document.createElement("ul");
    ul.className = "exp-bullets";
    (item.bullets || []).forEach((b) => {
      const li = document.createElement("li");
      li.textContent = b;
      ul.appendChild(li);
    });

    body.append(role, company, ul);
    wrapper.append(period, body);
    els.experience.appendChild(wrapper);
  });

  // Projects
  els.projects.innerHTML = "";
  (data.projects || []).forEach((proj) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const title = document.createElement("h3");
    title.className = "project-title";
    const span = document.createElement("span");
    span.textContent = proj.title || "";
    title.appendChild(span);

    if (proj.link) {
      const a = document.createElement("a");
      a.href = proj.link;
      a.textContent = proj.linkLabel || "Link";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      title.appendChild(a);
    }

    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = proj.description || "";

    card.append(title, desc);
    els.projects.appendChild(card);
  });

  // Skills
  els.skills.innerHTML = "";
  (data.skills || []).forEach((group) => {
    const wrap = document.createElement("div");
    const label = document.createElement("div");
    label.className = "skill-group-label";
    label.textContent = group.group || "";

    const tags = document.createElement("div");
    tags.className = "skill-tags";
    (group.items || []).forEach((skill) => {
      const tag = document.createElement("span");
      tag.className = "skill-tag";
      tag.textContent = skill;
      tags.appendChild(tag);
    });

    wrap.append(label, tags);
    els.skills.appendChild(wrap);
  });

  // Education
  els.education.innerHTML = "";
  (data.education || []).forEach((edu) => {
    const wrap = document.createElement("div");
    const degree = document.createElement("p");
    degree.className = "edu-degree";
    degree.textContent = edu.degree || "";

    const school = document.createElement("p");
    school.className = "edu-school";
    school.textContent = edu.school || "";

    const year = document.createElement("span");
    year.className = "edu-year";
    year.textContent = edu.year || "";

    wrap.append(degree, school, year);
    els.education.appendChild(wrap);
  });

  if (isCustom) {
    els.statusDot.classList.add("loaded");
    els.statusText.textContent = "Custom Resume Loaded";
  } else {
    els.statusDot.classList.remove("loaded");
    els.statusText.textContent = "Template Mode — Ready for your resume";
  }
}

function showFeedback(message, type) {
  els.uploadFeedback.hidden = false;
  els.uploadFeedback.textContent = message;
  els.uploadFeedback.className = `upload-feedback ${type}`;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function handleFile(file) {
  if (!file) return;
  const nameLower = file.name.toLowerCase();

  if (file.type === "application/pdf" || nameLower.endsWith(".pdf")) {
    if (currentPdfUrl) URL.revokeObjectURL(currentPdfUrl);
    currentPdfUrl = URL.createObjectURL(file);
    els.pdfIframe.src = currentPdfUrl;
    els.pdfFilename.textContent = file.name;
    els.pdfFilesize.textContent = formatBytes(file.size);
    els.pdfDownloadLink.href = currentPdfUrl;
    els.pdfDownloadLink.download = file.name;

    els.viewPdfBtn.hidden = false;
    els.statusDot.classList.add("loaded");
    els.statusText.textContent = `PDF Attached: ${file.name}`;
    showFeedback(`Loaded "${file.name}". Opening PDF preview...`, "success");

    setTimeout(() => {
      closeModal();
      showPdfView();
    }, 500);
    return;
  }

  if (file.type === "application/json" || nameLower.endsWith(".json")) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
        renderResume(parsed, true);
        showFeedback(`Loaded "${file.name}" into your resume page.`, "success");
        setTimeout(() => {
          closeModal();
          showWebView();
        }, 500);
      } catch (err) {
        showFeedback(`Invalid JSON file: ${err.message}`, "error");
      }
    };
    reader.readAsText(file);
    return;
  }

  showFeedback("Unsupported file type. Please upload a .pdf or .json file.", "error");
}

function showPdfView() {
  els.resumeSheet.hidden = true;
  els.pdfViewerCard.hidden = false;
}

function showWebView() {
  els.pdfViewerCard.hidden = true;
  els.resumeSheet.hidden = false;
}

function openModal() {
  els.uploadFeedback.hidden = true;
  els.uploadModal.hidden = false;
}

function closeModal() {
  els.uploadModal.hidden = true;
}

// Event Listeners
els.openUploadBtn.addEventListener("click", openModal);
els.closeModalBtn.addEventListener("click", closeModal);
els.uploadModal.addEventListener("click", (e) => {
  if (e.target === els.uploadModal) closeModal();
});

els.browseBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  els.fileInput.click();
});

els.dropZone.addEventListener("click", () => els.fileInput.click());
els.fileInput.addEventListener("change", (e) => {
  handleFile(e.target.files[0]);
  els.fileInput.value = "";
});

els.dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  els.dropZone.classList.add("drag-over");
});

els.dropZone.addEventListener("dragleave", () => {
  els.dropZone.classList.remove("drag-over");
});

els.dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  els.dropZone.classList.remove("drag-over");
  handleFile(e.dataTransfer.files[0]);
});

els.viewPdfBtn.addEventListener("click", showPdfView);
els.closePdfBtn.addEventListener("click", showWebView);
els.printBtn.addEventListener("click", () => window.print());

els.downloadTemplateBtn.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(DEFAULT_RESUME, null, 2)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "resume-template.json";
  a.click();
  URL.revokeObjectURL(url);
});

els.resetDemoBtn.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  renderResume(DEFAULT_RESUME, false);
  showFeedback("Reset to sample resume.", "success");
});

els.themeToggle.addEventListener("click", () => {
  const html = document.documentElement;
  const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", next);
  localStorage.setItem("resume_site_theme", next);
});

// Initialize
(function init() {
  const savedTheme = localStorage.getItem("resume_site_theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  const savedJson = localStorage.getItem(STORAGE_KEY);
  if (savedJson) {
    try {
      renderResume(JSON.parse(savedJson), true);
      return;
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }
  renderResume(DEFAULT_RESUME, false);
})();

