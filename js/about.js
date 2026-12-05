// about.js - animated numbers on the About page
document.querySelectorAll("[data-count]").forEach(el => {
  const target = +el.dataset.count; let n = 0;
  const step = Math.max(1, Math.round(target / 60));
  const timer = setInterval(() => {
    n += step;
    if(n >= target){ n = target; clearInterval(timer); }
    el.textContent = n.toLocaleString() + "+";
  }, 25);
});