const cartContainer = document.getElementById("cart-container");

function renderCart() {
  const cart = getCart();
  const entries = Object.entries(cart).map(([id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === Number(id));
    return product ? { ...product, qty } : null;
  }).filter(Boolean);

  if (entries.length === 0) {
    cartContainer.innerHTML = `
      <p>购物车为空，快去添加商品吧。</p>
      <a class="btn btn-primary" href="index.html">去逛商品列表</a>
    `;
    return;
  }

  const total = entries.reduce((sum, item) => sum + item.price * item.qty, 0);

  cartContainer.innerHTML = `
    <table class="cart-table">
      <thead>
        <tr>
          <th>商品</th>
          <th>单价</th>
          <th>数量</th>
          <th>小计</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        ${entries.map((item) => `
          <tr>
            <td>${item.name}</td>
            <td>${formatPrice(item.price)}</td>
            <td>
              <input type="number" min="1" value="${item.qty}" data-qty-id="${item.id}" style="width:72px" />
            </td>
            <td>${formatPrice(item.price * item.qty)}</td>
            <td><button class="btn btn-danger" data-remove-id="${item.id}">删除</button></td>
          </tr>
        `).join("")}
      </tbody>
    </table>

    <div class="cart-summary">
      <strong>合计：${formatPrice(total)}</strong>
      <button class="btn btn-secondary" id="clear-cart">清空购物车</button>
    </div>
  `;
}

cartContainer.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLElement)) {
    return;
  }

  if (event.target.id === "clear-cart") {
    saveCart({});
    renderCart();
    return;
  }

  if (event.target instanceof HTMLButtonElement && event.target.dataset.removeId) {
    removeFromCart(Number(event.target.dataset.removeId));
    renderCart();
  }
});

cartContainer.addEventListener("change", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLInputElement) || !target.dataset.qtyId) {
    return;
  }

  const nextQty = Number(target.value);
  updateQuantity(Number(target.dataset.qtyId), nextQty);
  renderCart();
});

renderCart();
