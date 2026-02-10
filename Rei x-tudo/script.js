const cart = [];
const cartItems = document.getElementById("cartItems");
const totalEl = document.getElementById("total");

function addItem(name, price) {
  const item = cart.find(i => i.name === name);
  if (item) {
    item.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  renderCart();
}

function changeQty(name, delta) {
  const item = cart.find(i => i.name === name);
  item.qty += delta;
  if (item.qty <= 0) removeItem(name);
  renderCart();
}

function removeItem(name) {
  const index = cart.findIndex(i => i.name === name);
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price * item.qty;

    cartItems.innerHTML += `
      <div class="cart-item">
        <span>${item.qty}x ${item.name}</span>
        <div class="cart-controls">
          <button onclick="changeQty('${item.name}',-1)">-</button>
          <button onclick="changeQty('${item.name}',1)">+</button>
          <button onclick="removeItem('${item.name}')">❌</button>
        </div>
      </div>
    `;
  });

  totalEl.textContent = total.toFixed(2);
}

function finishOrder() {
  if (!cart.length) {
    alert("Carrinho vazio!");
    return;
  }

  let msg = "Olá! Gostaria de fazer o pedido:%0A%0A";
  let total = 0;

  cart.forEach(item => {
    msg += `${item.qty}x ${item.name} - R$ ${(item.price * item.qty).toFixed(2)}%0A`;
    total += item.price * item.qty;
  });

  msg += `%0ATotal: R$ ${total.toFixed(2)}`;

  window.open(`https://wa.me/5511999999999?text=${msg}`, "_blank");
}
