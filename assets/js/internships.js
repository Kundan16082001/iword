const grid = document.getElementById("internshipGrid");
const filterBox = document.getElementById("internshipFilters");

let internships = [];
let activeDomain = "all";

/* LOAD JSON */
fetch("assets/data/internships.json")
  .then(res => res.json())
  .then(data => {
    internships = data;
    createFilters(data);
    renderInternships();
  });

/* CREATE FILTER BUTTONS */
function createFilters(data) {
  const domains = [...new Set(data.map(i => i.domain))];

  domains.forEach(domain => {
    const btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.innerText = domain;
    btn.dataset.domain = domain;

    btn.onclick = () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeDomain = domain;
      renderInternships();
    };

    filterBox.appendChild(btn);
  });
}

/* RENDER CARDS */
function renderInternships() {
  grid.innerHTML = "";

  internships
    .filter(i => activeDomain === "all" || i.domain === activeDomain)
    .forEach(i => {
      const card = document.createElement("div");
      card.className = "internship-card";

      card.innerHTML = `
        <img src="${i.logo}" alt="${i.domain}">
        <h3>${i.title}</h3>
        <p><strong>Domain:</strong> ${i.domain}</p>
        <p><strong>Duration:</strong> ${i.duration}</p>
        <p><strong>Stipend:</strong> ${i.stipend}</p>
        <span class="apply-btn" onclick='openModal(${JSON.stringify(i)})'>
          Apply Now
        </span>
      `;

      grid.appendChild(card);
    });
}

/* MODAL */
function openModal(data) {
  document.getElementById("applyModal").style.display = "flex";
  document.getElementById("modalTitle").innerText = data.title;
  document.getElementById("modalDesc").innerText = data.description;

  document.getElementById("modalDetails").innerHTML = `
    <li><strong>Mode:</strong> ${data.mode}</li>
    <li><strong>Eligibility:</strong> ${data.eligibility}</li>
    <li><strong>CTC After Placement:</strong> ${data.ctcAfterPlacement}</li>
    <li><strong>Skills:</strong> ${data.skills.join(", ")}</li>
  `;
}

function closeModal() {
  document.getElementById("applyModal").style.display = "none";
}
