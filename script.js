// DADOS DE PRODUTO FAKES PARA PREENCHER O DETALHE
// (em um app real, isso viria da API / backend)
const products = {
  1: {
    id: 1,
    title: "Gabinete Gamer Cosmos",
    price: "R$ 149,99",
    image: "https://via.placeholder.com/600x400?text=Gabinete+Gamer",
    description:
      "Gabinete gamer preto com lateral em vidro temperado e excelente fluxo de ar."
  },
  2: {
    id: 2,
    title: "Processador AMD Ryzen 7 5700X",
    price: "R$ 1.249,99",
    image: "https://via.placeholder.com/600x400?text=Ryzen+7+5700X",
    description:
      "Processador AMD Ryzen 7 5700X, 8 núcleos, 16 threads, ideal para jogos e multitarefa."
  },
  3: {
    id: 3,
    title: "Placa de vídeo RTX 4070",
    price: "R$ 3.999,99",
    image: "https://via.placeholder.com/600x400?text=RTX+4070",
    description:
      "Placa de vídeo NVIDIA GeForce RTX 4070 com 12GB GDDR6X para alto desempenho em 1440p."
  }
};

// FUNÇÃO GENÉRICA PARA TROCAR DE TELA
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });
  document.getElementById(id).classList.add("active");
}

// --- NAVEGAÇÃO BÁSICA ENTRE AS TELAS ---

// Botões da tela inicial para ir ao Login
document.getElementById("btn-go-login").addEventListener("click", () => {
  showScreen("screen-login");
});

document.getElementById("btn-go-login-bottom").addEventListener("click", () => {
  showScreen("screen-login");
});

// Botão "Voltar" no Login retorna para a tela inicial
document.getElementById("btn-back-start").addEventListener("click", () => {
  showScreen("screen-start");
});

// Submissão do formulário de login
// Aqui só evita o reload e vai direto para a Home
document.getElementById("login-form").addEventListener("submit", event => {
  event.preventDefault();
  showScreen("screen-home");
});

// --- ABRIR DETALHE DE PRODUTO ---

// Pega todos os cards de produto da home
const productCards = document.querySelectorAll(".product-card");

// Para cada card, adiciona um listener de clique
productCards.forEach(card => {
  card.addEventListener("click", () => {
    const id = card.getAttribute("data-id");
    openProductDetail(id);
  });
});

// Preenche a tela de detalhe com dados do produto clicado
function openProductDetail(id) {
  const product = products[id];
  if (!product) return;

  document.getElementById("detail-image").src = product.image;
  document.getElementById("detail-image").alt = product.title;
  document.getElementById("detail-title").textContent = product.title;
  document.getElementById("detail-title-top").textContent = product.title;
  document.getElementById("detail-price").textContent = product.price;
  document.getElementById("detail-description").textContent = product.description;

  showScreen("screen-product");
}

// Botão voltar na tela de detalhe leva de volta à Home
document.getElementById("btn-back-home").addEventListener("click", () => {
  showScreen("screen-home");
});

// Botões "Carrinho" e "Comprar"
// Aqui apenas mostram alerts para simular
document.getElementById("btn-add-cart").addEventListener("click", () => {
  alert("Produto adicionado ao carrinho (simulação).");
});

document.getElementById("btn-buy").addEventListener("click", () => {
  alert("Fluxo de compra iniciado (simulação).");
});
