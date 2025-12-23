// MENU HAMBÚRGUER
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  mobileMenu.style.display = mobileMenu.style.display === "block" ? "none" : "block";
});

// BOTÃO VER PRODUTOS
const openProducts = document.getElementById("open-products");
const allProducts = document.getElementById("all-products");

openProducts.addEventListener("click", () => {
  allProducts.classList.toggle("hidden");
  allProducts.scrollIntoView({ behavior: "smooth" });
});

// CARROSSEL
let index = 0;
const slides = document.querySelectorAll('.slide');
const carousel = document.querySelector('.carousel');
let interval = null;

function startCarousel() {
  interval = setInterval(() => {
    slides[index].classList.remove('active');
    index = (index + 1) % slides.length;
    slides[index].classList.add('active');
  }, 3000);
}

function stopCarousel() {
  clearInterval(interval);
}

if (slides.length > 0) {
  startCarousel();
  carousel.addEventListener('mouseenter', stopCarousel);
  carousel.addEventListener('mouseleave', startCarousel);
}

// BOTÕES PREV/NEXT CARROSSEL
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

prev.addEventListener('click', () => {
  slides[index].classList.remove('active');
  index = index - 1 < 0 ? slides.length - 1 : index - 1;
  slides[index].classList.add('active');
});

next.addEventListener('click', () => {
  slides[index].classList.remove('active');
  index = (index + 1) % slides.length;
  slides[index].classList.add('active');
});
document.addEventListener("click", (e) => {
  if (
    mobileMenu.style.display === "block" &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    mobileMenu.style.display = "none";
  }
});
// ===============================
// PESQUISA DE PRODUTOS
// ===============================

const searchInput = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");
const products = document.querySelectorAll(".product-card");

function filterProducts() {
  const term = searchInput.value.toLowerCase();

  products.forEach(product => {
    const name = product
      .querySelector(".product-name")
      .textContent
      .toLowerCase();

    if (name.includes(term)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}
// ===============================
// BUSCA GLOBAL (URL → PRODUTOS)
// ===============================

function getSearchQuery() {
  const params = new URLSearchParams(window.location.search);
  return params.get("q")?.toLowerCase() || "";
}

function filterProductsByQuery() {
  const query = getSearchQuery();
  if (!query) return;

  const products = document.querySelectorAll(".product-card");

  products.forEach(product => {
    const name = product
      .querySelector(".product-name")
      .textContent
      .toLowerCase();

    if (name.includes(query)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}

// executa automaticamente ao abrir a página
filterProductsByQuery();
function openProduct(id) {
  window.location.href = `produto.html?id=${id}`;
}
function openProduct(id) {
  window.location.href = "produto.html?id=" + id;
}

