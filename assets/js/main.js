        // Mobile Menu Toggle
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const navLinks = document.getElementById('navLinks');
        
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Smooth Scrolling for Navigation Links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    navLinks.classList.remove('active');
                    
                    // Update active link
                    document.querySelectorAll('.nav-links a').forEach(link => {
                        link.classList.remove('active');
                    });
                    this.classList.add('active');
                }
            });
        });
        
        // Project Filtering
        const filterButtons = document.querySelectorAll('.filter-btn');
        const projectCards = document.querySelectorAll('.project-card');
        const searchInput = document.getElementById('projectSearch');
        
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                button.classList.add('active');
                
                const filter = button.getAttribute('data-filter');
                filterProjects(filter);
            });
        });
        
        function filterProjects(filter) {
            const searchTerm = searchInput.value.toLowerCase();
            
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                const title = card.querySelector('h3').textContent.toLowerCase();
                const techTags = card.querySelectorAll('.tech-tag');
                let techText = '';
                techTags.forEach(tag => {
                    techText += tag.textContent.toLowerCase() + ' ';
                });
                
                const matchesFilter = filter === 'all' || category === filter;
                const matchesSearch = title.includes(searchTerm) || techText.includes(searchTerm);
                
                if (matchesFilter && matchesSearch) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        }
        
        // Search functionality
        searchInput.addEventListener('input', () => {
            const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
            filterProjects(activeFilter);
        });
        
        // Contact Form Submission
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
            });
        }
        
        // Initialize Charts
        document.addEventListener('DOMContentLoaded', function() {
            // Placement Bar Chart
            const ctx1 = document.getElementById('placementChart').getContext('2d');
            const placementChart = new Chart(ctx1, {
                type: 'bar',
                data: {
                    labels: ['2023', '2024', '2025'],
                    datasets: [{
                        label: 'Students Placed',
                        data: [85, 92, 78],
                        backgroundColor: '#4f46e5',
                        borderColor: '#4338ca',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: {
                        y: {
                            beginAtZero: true,
                            max: 100
                        }
                    },
                    plugins: {
                        legend: {
                            display: false
                        }
                    }
                }
            });
            
            // Placement Pie Chart
            const ctx2 = document.getElementById('placementPieChart').getContext('2d');
            const placementPieChart = new Chart(ctx2, {
                type: 'pie',
                data: {
                    labels: ['2023', '2024', '2025'],
                    datasets: [{
                        data: [85, 92, 78],
                        backgroundColor: ['#4f46e5', '#10b981', '#f59e0b'],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        });
// similar code for courses can be added here

async function loadCourses() {
  try {
    const response = await fetch('assets/data/courses.json'); // Path to your courses JSON
    const courses = await response.json();
    const grid = document.getElementById('coursesGrid');
    grid.innerHTML = '';

    courses.forEach(item => {
      const card = document.createElement('div');
      card.className = 'course-card';
      card.innerHTML = `
        <div class="course-header">
          <h3>${item.title}</h3>
          <div class="course-price">${item.price}</div>
        </div>
        <div class="course-details">
          <div class="course-duration">
            <i class="far fa-clock"></i>
            <span>${item.duration}</span>
          </div>
          <div class="course-afforableFees">
            <i class="fas fa-money-bill-wave"></i>
            <span>${item.affordableFees}</span>
          </div>
          <br>
          <div class="course-skills">
            <i class="fas fa-laptop-code"></i>
            <span>${item.skillsCovered.join(', ')}</span>
          </div>
          <div class="course-benefits">
            <i class="fas fa-graduation-cap"></i>
            <span>${item.benefits.join(', ')}</span>
          </div>
          <div class="course-description">
            <i class="fas fa-graduation-cap"></i>
            <span>${item.description}</span>
          </div>
          <button class="btn" style="width:100%; margin-top:20px;">Enroll Now</button>
        </div>
      `;
      grid.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading courses:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadCourses);

// similar for projects can be added here

async function loadProjects() {
  try {
    const response = await fetch('assets/data/projects.json');
    const projects = await response.json();
    const grid = document.getElementById('projectsGrid');
    grid.innerHTML = '';

    projects.forEach(project => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.setAttribute('data-category', project.category);

      card.innerHTML = `
        <span class="project-category">${project.category.charAt(0).toUpperCase() + project.category.slice(1)}</span>
        <h3>${project.title}</h3>
        <div class="project-tech">
          ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
        </div>
        <p>${project.description}</p>
      `;
      grid.appendChild(card);
    });

    // Filter functionality
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        grid.querySelectorAll('.project-card').forEach(card => {
          if (filter === 'all' || card.dataset.category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Search functionality
    const searchInput = document.getElementById('projectSearch');
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      grid.querySelectorAll('.project-card').forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(query) ? 'block' : 'none';
      });
    });

  } catch (error) {
    console.error('Error loading projects:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadProjects);

/* COUNTER */
document.querySelectorAll('[data-count]').forEach(el=>{
let t=+el.dataset.count,c=0,step=t/80;
let x=setInterval(()=>{
c+=step;if(c>=t){el.innerText=t;clearInterval(x)}else el.innerText=Math.floor(c);
},20);
});