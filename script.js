// Insert current year
document.getElementById('year').textContent = new Date().getFullYear();

// Load projects.json and render
fetch('projects.json')
  .then(r => r.json())
  .then(projects => {
    const list = document.getElementById('project-list');
    projects.forEach(p => {
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <a href="${p.link}" target="_blank" rel="noreferrer">View Project</a>
      `;
      list.appendChild(card);
    });
  })
  .catch(err => {
    console.error('Could not load projects.json', err);
  });

// simple escaping to avoid accidental HTML injection
function escapeHtml(text){
  return ('' + text).replace(/[&<>"']/g, match => {
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[match]);
  });
}
