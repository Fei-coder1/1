const productList = document.getElementById("product-list");

PRODUCTS.forEach((item) => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <h3>${item.name}</h3>
    <p class="muted">${item.desc}</p>
    <p class="price">${formatPrice(item.price)}</p>
    <button class="btn btn-primary" data-id="${item.id}">加入购物车</button>
  `;
  productList.appendChild(card);
});

productList.addEventListener("click", (event) => {
  if (!(event.target instanceof HTMLButtonElement)) {
    return;
  }

  const id = Number(event.target.dataset.id);
  addToCart(id);
  event.target.textContent = "已加入 ✓";
  setTimeout(() => {
    event.target.textContent = "加入购物车";
  }, 800);
});
