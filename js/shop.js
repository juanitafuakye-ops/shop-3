// shop.js - shows all products grouped by category
const nav = document.getElementById("cat-nav");
const wrap = document.getElementById("shop-sections");
categories.forEach(cat => {
  const slug = cat.replace(/\s+/g, "-").toLowerCase();
  nav.innerHTML += `<a href="#${slug}">${cat}</a>`;
  const items = products.filter(p => p.category === cat);
  wrap.innerHTML += `<h2 class="cat-title" id="${slug}">${cat}</h2>
    <div class="grid">${items.map(productCard).join("")}</div>`;
});