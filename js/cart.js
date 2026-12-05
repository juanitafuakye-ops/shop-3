// cart.js - cart page + checkout
const itemsBox = document.getElementById("cart-items");
function money(n){ return "GH₵" + n.toLocaleString(); }

function renderCart(){
  const cart = getCart();
  if(cart.length === 0){
    itemsBox.innerHTML = `<div class="empty"><p>Your cart is empty.</p><a href="shop.html" class="btn">Start Shopping</a></div>`;
    document.getElementById("sum-sub").textContent = money(0);
    document.getElementById("sum-total").textContent = money(0);
    return;
  }
  let subtotal = 0;
  itemsBox.innerHTML = cart.map(i => {
    const p = products.find(x => x.id === i.id);
    subtotal += p.price * i.qty;
    return `<div class="cart-item">
      <img src="${p.image}" alt="${p.name}">
      <div>
        <strong>${p.name}</strong><br><span>${money(p.price)} each</span>
        <div class="qty">
          <button onclick="changeQty(${p.id},-1)">−</button><span>${i.qty}</span><button onclick="changeQty(${p.id},1)">+</button>
        </div>
        <button class="remove" onclick="removeItem(${p.id})">Remove</button>
      </div>
      <div class="item-total">${money(p.price * i.qty)}</div>
    </div>`;
  }).join("");
  document.getElementById("sum-sub").textContent = money(subtotal);
  document.getElementById("sum-total").textContent = money(subtotal); // free delivery
}
function changeQty(id, d){
  let cart = getCart();
  const item = cart.find(i => i.id === id);
  item.qty += d;
  if(item.qty < 1) cart = cart.filter(i => i.id !== id);
  saveCart(cart); renderCart();
}
function removeItem(id){ saveCart(getCart().filter(i => i.id !== id)); renderCart(); }

document.getElementById("checkout-form").addEventListener("submit", function(e){
  e.preventDefault();
  const err = document.getElementById("form-error");
  const v = id => document.getElementById(id).value.trim();
  if(getCart().length === 0){ err.textContent = "Your cart is empty."; return; }
  if(!v("c-name") || !v("c-phone") || !v("c-email") || !v("c-address") || !v("c-region")){
    err.textContent = "Please fill in all delivery details."; return;
  }
  if(!/^\S+@\S+\.\S+$/.test(v("c-email"))){ err.textContent = "Enter a valid email address."; return; }
  err.textContent = "";
  const ref = "ES" + Math.floor(100000 + Math.random() * 900000);
  const name = v("c-name"), phone = v("c-phone"), region = v("c-region");
  this.classList.add("hidden");
  const box = document.getElementById("order-success");
  box.classList.remove("hidden");
  box.innerHTML = `Thank you, ${name}! &#127881;<br>Your order <strong>${ref}</strong> has been placed. We will contact you on ${phone} to confirm delivery to ${region}.`;
  saveCart([]); renderCart();
});
renderCart();