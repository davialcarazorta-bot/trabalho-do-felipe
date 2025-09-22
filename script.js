document.addEventListener('DOMContentLoaded', () => {
  // Atualiza o ano no rodapé
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Cria botão de alternância de tema
  const themeToggle = document.createElement('button');
  themeToggle.id = 'themeToggle';
  themeToggle.textContent = 'Alternar Tema';
  document.querySelector('header').appendChild(themeToggle);

  // Função de alternância de tema
  themeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme');
    document.body.setAttribute('data-theme', currentTheme === 'dark' ? 'light' : 'dark');
  });

  // Define tema inicial conforme preferência do sistema
  if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.setAttribute('data-theme', 'dark');
  } else {
    document.body.setAttribute('data-theme', 'light');
  }

  // Animação fade-in ao rolar
  const animatedEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  animatedEls.forEach(el => observer.observe(el));

  // Formulário de contato (simulação)
  const form = document.getElementById('contactForm');
  const notice = document.getElementById('notice');

  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (notice) notice.textContent = 'Mensagem enviada com sucesso (simulação).';
      form.reset();
    });
  }
});
