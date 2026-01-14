async function loadCourses() {
  try {
    const response = await fetch('assets/data/courses.json');
    const courses = await response.json();
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = '';

    courses.forEach(item => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-header">
          <h3>${item.title}</h3>
          <div class="course-price">${item.price}</div><br>
          <div class="course-afforableFees">
            <i class="fas fa-money-bill-wave"></i>
            <span>${item.affordableFees}</span>
          </div>
        </div>

        <div class="course-details">
          <div class="course-duration">
            <i class="far fa-clock"></i>
            <span>${item.duration}</span>
          </div>

          <div class="course-skills">
            <i class="fas fa-laptop-code"></i>
            <span>${item.skillsCovered.join(', ')}</span>
          </div>

          <div class="course-benefits">
            <i class="fas fa-graduation-cap"></i>
            <span>${item.benefits.join(', ')}</span>
          </div>

          <div class="course-description">
            <span>${item.description}</span>
          </div>

          <button class="btn" style="width:100%; margin-top:20px;"
            onclick='openCourseModal(${JSON.stringify(item)})'>
            Enroll Now
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading courses:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadCourses);

/* ================= MODAL FUNCTIONS ================= */

function openCourseModal(course) {
  document.getElementById("courseModal").style.display = "flex";

  document.getElementById("modalTitle").innerText = course.title;
  document.getElementById("modalDescription").innerText = course.description;
  document.getElementById("modalDuration").innerText = course.duration;
  document.getElementById("modalPrice").innerText = course.price;
//   document.getElementById("modalAffordable").innerText = course.affordableFees;

  const skills = document.getElementById("modalSkills");
  skills.innerHTML = "";
  course.skillsCovered.forEach(skill => {
    skills.innerHTML += `<li>${skill}</li>`;
  });

  const benefits = document.getElementById("modalBenefits");
  benefits.innerHTML = "";
  course.benefits.forEach(benefit => {
    benefits.innerHTML += `<li>${benefit}</li>`;
  });
}

function closeCourseModal() {
  document.getElementById("courseModal").style.display = "none";
}

window.addEventListener("click", e => {
  if (e.target.id === "courseModal") {
    closeCourseModal();
  }
});
