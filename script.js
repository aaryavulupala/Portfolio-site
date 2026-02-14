const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index * 80, 360)}ms`;
  observer.observe(el);
});

document.getElementById('year').textContent = new Date().getFullYear();
