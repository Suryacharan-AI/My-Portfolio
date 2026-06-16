const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

const setTheme = theme => {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    themeToggle.textContent = 'Light mode';
  } else {
    root.removeAttribute('data-theme');
    themeToggle.textContent = 'Dark mode';
  }
  localStorage.setItem('portfolio-theme', theme);
};

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    setTheme(current);
  });
}

if (savedTheme === 'light') {
  setTheme('light');
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

document.querySelectorAll('.reveal').forEach(section => observer.observe(section));

const updateScrollMargin = () => {
  const header = document.querySelector('.topbar');
  if (!header) return;
  const offset = header.offsetHeight + 18;
  document.documentElement.style.setProperty('--scroll-margin-top', `${offset}px`);
};

window.addEventListener('load', updateScrollMargin);
window.addEventListener('resize', updateScrollMargin);
