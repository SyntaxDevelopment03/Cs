 document.addEventListener("DOMContentLoaded", () => {
      const lazyItems = document.querySelectorAll('.lazy-content');

      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeUp');
            obs.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1
      });

      lazyItems.forEach(item => observer.observe(item));
    });

     const menuBtn = document.getElementById("menu-btn");
  const navMenu = document.getElementById("nav-menu");
  const close = document.getElementById("close");

  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("translate-x-full");
  });
  close.addEventListener('click', function() {
      navMenu.classList.toggle('translate-x-full')
  })
  const btn = document.getElementById('removeBtn');
  const card = document.getElementById('card');
  btn.addEventListener('click', () => {
   card.style.display = "none"
  })