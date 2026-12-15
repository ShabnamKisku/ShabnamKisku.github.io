const buttons = document.querySelectorAll('.filter-btn');
const projects = document.querySelectorAll('.project');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    buttons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.filter;
    projects.forEach(p => {
      p.style.display = (cat === 'all' || p.dataset.category === cat) ? 'block' : 'none';
    });
  });
});
