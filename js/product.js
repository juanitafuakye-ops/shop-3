// product.js - shared on every page: product list + cart helpers
const products = [
  // Bags
  {id:1, name:"Luxury Handbag", price:250, category:"Bags", image:"images/img6.jpg"},
  {id:2, name:"Pink Handbag", price:220, category:"Bags", image:"images/img8.jpg"},
  {id:3, name:"Light-Pink Handbag", price:100, category:"Bags", image:"images/img1.jpg"},
  {id:4, name:" Handbag", price:150, category:"Bags", image:"images/img2.jpg"},
  {id:5, name:"Black bag", price:80, category:"Bags", image:"images/img7.jpg"},
  {id:6, name:"Dinner bag", price:230, category:"Bags", image:"images/img12.jpg"},
  {id:7, name:"Small Black Handbag", price:50, category:"Bags", image:"images/img10.jpg"},
  {id:8, name:"White Handbag", price:300, category:"Bags", image:"images/img9.jpg"},
  {id:9, name:"Orange Waistbag", price:100, category:"Bags", image:"images/img5.jpg"},
  {id:10, name:"Mini White Handbag", price:220, category:"Bags", image:"images/img11.jpg"},
  {id:11, name:"Cute PinkS Handbag", price:90, category:"Bags", image:"images/img13.jpg"},
  {id:12, name:"Black Handbag", price:60, category:"Bags", image:"images/img3.jpg"},
  {id:13, name:"White Handbag", price:110, category:"Bags", image:"images/img4.jpg"},
  // Jewelries
  {id:14, name:"Mable Jewelry set 1", price:100, category:"Jewelries", image:"images/img15.jpg"},
  {id:15, name:"Gold Jewelry set 1", price:150, category:"Jewelries", image:"images/img16.jpg"},
  {id:16, name:"Gold Necklace 1", price:50, category:"Jewelries", image:"images/img14.jpg"},
  {id:17, name:"Gold Necklace 2", price:90, category:"Jewelries", image:"images/img17.jpg"},
  {id:18, name:"Classy Earrings", price:40, category:"Jewelries", image:"images/img18.jpg"},
  {id:19, name:"Anklet", price:40, category:"Jewelries", image:"images/img19.jpg"},
  {id:20, name:"Round Earrings set", price:60, category:"Jewelries", image:"images/img20.jpg"},
  {id:21, name:"Marble Jewelry set 2", price:90, category:"Jewelries", image:"images/img21.jpg"},
  {id:22, name:"Gold Jewelry set 2", price:130, category:"Jewelries", image:"images/img22.jpg"},
  // Clothes
  {id:23, name:"Pink Dress Collection", price:180, category:"Clothes", image:"images/img31.jpg"},
  {id:24, name:"Dinner Outfit", price:200, category:"Clothes", image:"images/img23.jpg"},
  {id:25, name:"Top & Skirt Collection", price:210, category:"Clothes", image:"images/img29.jpg"},
  {id:26, name:"summer Outfit", price:100, category:"Clothes", image:"images/img24.jpg"},
  {id:27, name:"Office Outfit 1", price:280, category:"Clothes", image:"images/img25.jpg"},
  {id:28, name:"Office Outfit 2", price:300, category:"Clothes", image:"images/img26.jpg"},
  {id:29, name:"Silk Outfit", price:450, category:"Clothes", image:"images/img27.jpg"},
  {id:30, name:"Formal Outfit", price:550, category:"Clothes", image:"images/img28.jpg"},
  {id:31, name:"Pink Dinner Outfit", price:250, category:"Clothes", image:"images/img30.jpg"},
  // Watches
  {id:32, name:"Elegant Gold Watch 1", price:350, category:"Watches", image:"images/img33.jpg"},
  {id:33, name:"Elegant Pink Watch", price:300, category:"Watches", image:"images/img35.jpg"},
  {id:34, name:"Elegant Silver Watch", price:400, category:"Watches", image:"images/img32.jpg"},
  {id:35, name:"Pink  Watch 1", price:280, category:"Watches", image:"images/img34.jpg"},
  {id:36, name:"Elegant Gold Watch 2", price:300, category:"Watches", image:"images/img36.jpg"},
  {id:37, name:"Pink Watch 2", price:270, category:"Watches", image:"images/img37.jpg"},
  // Footwear
  {id:38, name:"Fashion Sneakers", price:400, category:"Footwear", image:"images/img38.jpg"},
  {id:39, name:"Pink High Heels", price:380, category:"Footwear", image:"images/img39.jpg"},
  {id:40, name:"Sandals", price:100, category:"Footwear", image:"images/img43.jpg"},
  {id:41, name:"Boots 1", price:500, category:"Footwear", image:"images/img44.jpg"},
  {id:42, name:"Boots 2", price:550, category:"Footwear", image:"images/img40.jpg"},
  {id:43, name:"Black Sneakers", price:500, category:"Footwear", image:"images/img41.jpg"},
  {id:44, name:"Cream Low Heels", price:300, category:"Footwear", image:"images/img42.jpg"},
  // Makeup Essentials
  {id:45, name:"Beauty Makeup Set", price:150, category:"Makeup Essentials", image:"images/img46.jpg"},
  {id:46, name:"Skincare Beauty Set 1", price:170, category:"Makeup Essentials", image:"images/img49.jpg"},
  {id:47, name:"Beauty Makeup Brushes", price:90, category:"Makeup Essentials", image:"images/img47.jpg"},
  {id:48, name:"Perfumes 1", price:450, category:"Makeup Essentials", image:"images/img52.jpg"},
  {id:49, name:"Perfumes 2", price:400, category:"Makeup Essentials", image:"images/img48.jpg"},
  {id:50, name:"Lip Essentials", price:250, category:"Makeup Essentials", image:"images/img45.jpg"},
  {id:51, name:"Makeup Foundation Essentials", price:250, category:"Makeup Essentials", image:"images/img50.jpg"},
  {id:52, name:"Makeup Eyeshadow Essentials", price:120, category:"Makeup Essentials", image:"images/img51.jpg"},
  {id:53, name:"Skincare Beauty Set 2", price:200, category:"Makeup Essentials", image:"images/img53.jpg"},
  // Christmas Package
  {id:54, name:"Christmas Gift Box", price:120, category:"Christmas Package", image:"images/img58.jpg"},
  {id:55, name:"Pink Christmas Bundle", price:400, category:"Christmas Package", image:"images/img55.jpg"},
  {id:56, name:"Rose Gift Bouquet", price:150, category:"Christmas Package", image:"images/img54.jpg"},
  {id:57, name:"Chritmas Gift Set", price:350, category:"Christmas Package", image:"images/img56.jpg"},
  {id:58, name:"Christmas Bag Gift Set", price:390, category:"Christmas Package", image:"images/img57.jpg"},
  {id:59, name:"Winter Gift Set", price:280, category:"Christmas Package", image:"images/img59.jpg"},
  {id:60, name:"Val's Exclusive", price:200, category:"Christmas Package", image:"images/img60.jpg"},
  {id:61, name:"Winter Gift Box", price:290, category:"Christmas Package", image:"images/img61.jpg"},
  {id:62, name:"Special Season Body Essentials", price:500, category:"Christmas Package", image:"images/img62.jpg"},
];

const categories = ["Bags","Jewelries","Clothes","Watches","Footwear","Makeup Essentials","Christmas Package"];

function getCart(){ return JSON.parse(localStorage.getItem("eliteCart")) || []; }
function saveCart(cart){ localStorage.setItem("eliteCart", JSON.stringify(cart)); updateCartCount(); }
function updateCartCount(){
  const total = getCart().reduce((n,i)=>n+i.qty,0);
  const el = document.getElementById("cart-count");
  if(el) el.textContent = total;
}
function showToast(msg){
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"), 1800);
}
function addToCart(id){
  const cart = getCart();
  const found = cart.find(i=>i.id===id);
  if(found){ found.qty++; } else { cart.push({id:id, qty:1}); }
  saveCart(cart);
  showToast("Added to cart ✔");
}
function productCard(p){
  return `<div class="card">
    <img src="${p.image}" alt="${p.name}">
    <h3>${p.name}</h3>
    <div class="price">GH₵${p.price}</div>
    <button class="btn" onclick="addToCart(${p.id})">&#128722; Add to Cart</button>
  </div>`;
}
document.getElementById("year").textContent = new Date().getFullYear();
updateCartCount();