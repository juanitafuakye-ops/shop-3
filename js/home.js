// home.js - shows 3 featured products on the homepage
const featured = [1, 9, 8];
document.getElementById("home-products").innerHTML =
  featured.map(id => productCard(products.find(p => p.id === id))).join("");