// =============================
// SCRIPT DO SITE DECOR FERRO METAIS
// =============================

// Este arquivo está pronto para receber funções extras.
// Caso queira animações, efeitos ou interações adicionais, posso adicionar.
let cartIcon;
let cartSidebar;
let cartOverlay;
let closeSidebar;
let cartItemsSidebar;
let cartTotalSidebar;
let finalizarCompraSidebar;

// Exemplo: Pausar carrossel ao passar o mouse
const carouselElement = document.querySelector('#mainCarousel');
if (carouselElement) {
  carouselElement.addEventListener('mouseenter', () => {
    const carousel = bootstrap.Carousel.getInstance(carouselElement);
    if (carousel) carousel.pause();
  });

  carouselElement.addEventListener('mouseleave', () => {
    const carousel = bootstrap.Carousel.getInstance(carouselElement);
    if (carousel) carousel.cycle();
  });
}

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartDisplay() {
  document.getElementById("cartCount").textContent =
  cart.reduce((soma, item) => soma + item.qtd, 0);

}
function updateCartSidebar() {
    cartItemsSidebar.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.preco * item.qtd;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
            <strong>${item.nome}</strong><br>
            Qtd: ${item.qtd} — R$ ${(item.preco * item.qtd).toFixed(2)}
            <span class="remove-item" data-index="${index}">x</span>
        `;
        cartItemsSidebar.appendChild(div);
    });

    cartTotalSidebar.textContent = `Total: R$ ${total.toFixed(2)}`;

    // remover item
    document.querySelectorAll(".remove-item").forEach(btn => {
        btn.addEventListener("click", e => {
            const index = e.target.dataset.index;
            cart.splice(index, 1);
            localStorage.setItem("cart", JSON.stringify(cart));
            updateCartSidebar();
            updateCartDisplay();
        });
    });
}

document.addEventListener("DOMContentLoaded", () => {

  cartIcon = document.getElementById("cartIcon");
  cartSidebar = document.getElementById("cartSidebar");
  cartOverlay = document.getElementById("cartOverlay");
  closeSidebar = document.getElementById("closeSidebar");
  cartItemsSidebar = document.getElementById("cartItemsSidebar");
  cartTotalSidebar = document.getElementById("cartTotalSidebar");
  finalizarCompraSidebar = document.getElementById("finalizarCompraSidebar");

  updateCartDisplay();
  updateCartSidebar();

  document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const nome = button.dataset.name;
      const preco = Number(button.dataset.price);
      const imagem = button.dataset.imagem;

      let itemExistente = cart.find(item => item.id === id);

      if (itemExistente) {
        itemExistente.qtd++;
      } else {
        cart.push({ id, nome, preco, imagem, qtd: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartSidebar();
      updateCartDisplay(); // atualiza na hora
    });
  });

  cartIcon.addEventListener("click", () => {
    cartSidebar.classList.add("open");
    cartOverlay.style.display = "block";
  });

  closeSidebar.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
    cartOverlay.style.display = "none";
  });

  cartOverlay.addEventListener("click", () => {
    cartSidebar.classList.remove("open");
    cartOverlay.style.display = "none";
  });

  if (finalizarCompraSidebar) {
    finalizarCompraSidebar.addEventListener("click", () => {
      window.location.href = "carrinho.html";
    });
  }

  if (document.getElementById("listaCarrinho")) {
    renderizarCarrinho();
  }
});



function renderizarCarrinho() {
  let carrinho = JSON.parse(localStorage.getItem("cart")) || [];
  let container = document.getElementById("listaCarrinho");

  container.innerHTML = "";

  if (carrinho.length === 0) {
    container.innerHTML = "<p>Seu carrinho está vazio.</p>";
    return;
  }

  carrinho.forEach(item => {
    container.innerHTML += `
      <div class="product">
        <img src="${item.imagem}" alt="">
        <div class="info">
          <strong>${item.nome}</strong>
          <span>Cód. ${item.id}</span>

          <div class="qty">
            <button onclick="alterarQtd('${item.id}', -1)">-</button>
            <span>${item.qtd}</span>
            <button onclick="alterarQtd('${item.id}', 1)">+</button>
          </div>
        </div>

        <div class="price">
          R$ ${(item.preco * item.qtd).toFixed(2)}
        </div>
      </div>
    `;
  });
}
function alterarQtd(id, delta) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart = cart.map(item => {
    if (item.id === id) {
      item.qtd += delta;
      if (item.qtd < 1) item.qtd = 1;
    }
    return item;
  });

  localStorage.setItem("cart", JSON.stringify(cart));
  renderizarCarrinho();
  updateCartSidebar();
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("listaCarrinho")) {
    renderizarCarrinho();
  }
});
