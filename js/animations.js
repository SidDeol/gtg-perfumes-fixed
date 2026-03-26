const counters = document.querySelectorAll('.count');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const target = +counter.dataset.target;
      let count = 0;
      const step = target / 100;

      const interval = setInterval(() => {
        count += step;
        if (count >= target) {
          count = target;
          clearInterval(interval);
        }
        counter.textContent = Math.floor(count);
      }, 20);

      observer.unobserve(counter);
    }
  });
});

counters.forEach(counter => observer.observe(counter));
