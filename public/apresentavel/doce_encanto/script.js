// DOCE ENCANTO — interações demonstrativas
// Para pedidos reais, substitua o valor abaixo pelo WhatsApp da doceria
// usando o formato internacional, somente números: 55 + DDD + número.
const WHATSAPP_NUMBER = ""; // Ex.: "5585999999999"

const cart = [];
const toast = document.querySelector(".toast");
const cartDialog = document.querySelector(".cart-dialog");
const cartItems = document.querySelector(".cart-items");
let toastTimer;

document.getElementById("year").textContent = new Date().getFullYear();

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function updateCart() {
  document.querySelector(".cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.querySelector(".cart-total strong").textContent = money(total);
  if (!cart.length) {
    cartItems.innerHTML = '<p style="color:#806f6f;font-size:12px">Seu pedido ainda está vazio. Escolha um doce para começar. ♡</p>';
    return;
  }
  cartItems.innerHTML = cart.map((item, index) => `
    <div class="cart-row">
      <span>${item.name} × ${item.quantity}</span>
      <span>${money(item.price * item.quantity)} <button data-remove="${index}" aria-label="Remover ${item.name}">×</button></span>
    </div>`).join("");
}

document.querySelectorAll(".quick-add").forEach(button => {
  button.addEventListener("click", () => {
    const name = button.dataset.product;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity += 1;
    else cart.push({ name, price, quantity: 1 });
    updateCart();
    showToast(`${name} adicionado ao seu pedido ♡`);
  });
});

document.querySelector(".cart-fab").addEventListener("click", () => {
  updateCart();
  cartDialog.showModal();
});
document.querySelector(".close-dialog").addEventListener("click", () => cartDialog.close());
cartDialog.addEventListener("click", event => {
  if (event.target === cartDialog) cartDialog.close();
});
cartItems.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;
  cart.splice(Number(button.dataset.remove), 1);
  updateCart();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(filter => filter.classList.toggle("active", filter === button));
    const category = button.dataset.filter;
    document.querySelectorAll(".product-card").forEach(card => {
      card.hidden = category !== "todos" && card.dataset.category !== category;
    });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  menuToggle.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  menuToggle.textContent = "☰";
}));

function orderMessage() {
  if (!cart.length) return "Olá! Gostaria de conhecer os doces e consultar opções de encomenda da Doce Encanto.";
  const lines = cart.map(item => `• ${item.name} x${item.quantity} — ${money(item.price * item.quantity)}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return `Olá! Gostaria de consultar este pedido na Doce Encanto:\n${lines.join("\n")}\nTotal ilustrativo: ${money(total)}\nPoderiam confirmar disponibilidade e valores?`;
}
function openWhatsApp() {
  if (!WHATSAPP_NUMBER) {
    showToast("Demonstração: configure o WhatsApp no arquivo script.js.");
    return;
  }
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderMessage())}`, "_blank", "noopener,noreferrer");
}
document.getElementById("order-button").addEventListener("click", event => {
  event.preventDefault();
  openWhatsApp();
});
document.querySelector(".checkout-button").addEventListener("click", openWhatsApp);

updateCart();
