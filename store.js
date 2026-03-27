const PRODUCTS = [
  { id: 1, name: "RTX 4070 显卡", price: 4299, desc: "高性能 2K/4K 游戏体验" },
  { id: 2, name: "Intel i7-14700KF", price: 2899, desc: "多核高频，游戏生产力兼顾" },
  { id: 3, name: "32GB DDR5 内存", price: 799, desc: "6000MHz 高频，低时序" },
  { id: 4, name: "1TB NVMe SSD", price: 499, desc: "高速读取，系统秒开" },
  { id: 5, name: "850W 金牌电源", price: 699, desc: "稳定输出，静音风扇" },
  { id: 6, name: "27 英寸 2K 显示器", price: 1599, desc: "165Hz 刷新率，IPS 面板" }
];

const CART_KEY = "simple_pc_cart";

function formatPrice(value) {
  return `¥${value.toLocaleString("zh-CN")}`;
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  cart[productId] = (cart[productId] || 0) + 1;
  saveCart(cart);
}

function removeFromCart(productId) {
  const cart = getCart();
  delete cart[productId];
  saveCart(cart);
}

function updateQuantity(productId, quantity) {
  const cart = getCart();
  if (quantity <= 0) {
    delete cart[productId];
  } else {
    cart[productId] = quantity;
  }
  saveCart(cart);
}
