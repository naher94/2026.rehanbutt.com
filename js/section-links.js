// Touch screens have no hover, so each header link's shape pops out once as it scrolls into view.
(function () {
  if (!window.matchMedia('(hover: none)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach((entry, i) => {
      observer.unobserve(entry.target);
      setTimeout(() => entry.target.classList.add('is-popped'), 600 + i * 350);
      setTimeout(() => entry.target.classList.remove('is-popped'), 2200 + i * 350);
    });
  }, { rootMargin: '0px 0px -15% 0px' });
  document.querySelectorAll('.section-link').forEach((link) => observer.observe(link));
})();
