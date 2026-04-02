const projects = [
  {
    title: "S&P 500 Analysis ML",
    description:
      "A machine learning and data analysis project focused on the S&P 500, exploring market patterns and short-term movement prediction.",
    tags: ["Python", "Machine Learning", "Data Analysis"],
    liveUrl: "https://github.com/minamoqadasi/sp500-analysis-ml",
    codeUrl: "https://github.com/minamoqadasi/sp500-analysis-ml",
  },
  {
    title: "Mortgage Calculator Java",
    description:
      "A Java project that calculates mortgage payments, built to practice core programming concepts, user input handling, and financial logic.",
    tags: ["Java", "Software Development", "CLI"],
    liveUrl: "https://github.com/minamoqadasi/mortgage-calculator-java",
    codeUrl: "https://github.com/minamoqadasi/mortgage-calculator-java",
  },
];

const projectsGrid = document.querySelector("#projects-grid");

function renderProjects() {
  const cards = projects
    .map(
      (project, index) => `
        <article class="project-card">
          <div class="project-meta">
            <div>
              <span class="project-index">0${index + 1}</span>
            </div>
            <div>
              <h3>${project.title}</h3>
              <ul class="project-tags" aria-label="${project.title} technologies">
                ${project.tags.map((tag) => `<li>${tag}</li>`).join("")}
              </ul>
            </div>
          </div>
          <p>${project.description}</p>
          <div class="project-links">
            <a href="${project.liveUrl}" target="_blank" rel="noreferrer">View Project</a>
            <a href="${project.codeUrl}" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </article>
      `
    )
    .join("");

  projectsGrid.innerHTML = cards;
}

renderProjects();
