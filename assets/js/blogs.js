async function loadBlogs() {
  const res = await fetch('assets/data/blogs.json');
  const blogs = await res.json();
  const grid = document.getElementById('blogGrid');

  blogs.forEach(blog => {
    const card = document.createElement('div');
    card.className = 'blog-card';
    card.innerHTML = `
      <img src="${blog.image}">
      <div class="blog-content">
        <h3>${blog.title}</h3>
        <div class="blog-meta">${blog.date} • ${blog.author}</div>
        <p>${blog.excerpt}</p>
        <span class="read-btn" onclick='openBlogModal(${JSON.stringify(blog)})'>Read More</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function openBlogModal(blog) {
  document.getElementById('blogModal').style.display = 'block';
  document.getElementById('modalTitle').innerText = blog.title;
  document.getElementById('modalMeta').innerText = blog.date + ' • ' + blog.author;
  document.getElementById('modalImage').src = blog.image;
  document.getElementById('modalBody').innerHTML = blog.content;
}

function closeBlogModal() {
  document.getElementById('blogModal').style.display = 'none';
}

window.onclick = e => {
  if (e.target.id === 'blogModal') closeBlogModal();
};

document.addEventListener('DOMContentLoaded', loadBlogs);
