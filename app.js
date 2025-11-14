// app.js - consumo da API Rick and Morty e criação de cards dinamicamente

const API_BASE = 'https://rickandmortyapi.com/api/character';
const cardsContainer = document.getElementById('cardsContainer');
const statusEl = document.getElementById('status');
const loadMoreBtn = document.getElementById('loadMore');
const searchInput = document.getElementById('searchInput');

let nextPageUrl = API_BASE; // começamos na primeira página

// Função para buscar dados da API
async function fetchCharacters(url) {
  setStatus('Carregando personagens...');
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Erro HTTP ${res.status}`);
    const data = await res.json();
    nextPageUrl = data.info.next; // url da próxima página (pode ser null)
    setStatus('');
    return data.results;
  } catch (err) {
    console.error(err);
    setStatus('Erro ao carregar dados. Veja o console.');
    return [];
  }
}

// Cria um card (DOM) para cada personagem
function createCard(person) {
  // Estrutura:
  // <article class="card">
  //   <img src="..." alt="...">
  //   <div class="card-body">
  //     <h3 class="card-title">Nome</h3>
  //     <p class="card-sub">Espécie • Gênero</p>
  //     <div class="badges"><span class="badge">Status</span> ...</div>
  //   </div>
  // </article>

  const article = document.createElement('article');
  article.className = 'card';

  const img = document.createElement('img');
  img.src = person.image;
  img.alt = `${person.name} — imagem`;
  article.appendChild(img);

  const body = document.createElement('div');
  body.className = 'card-body';

  const h3 = document.createElement('h3');
  h3.className = 'card-title';
  h3.textContent = person.name;
  body.appendChild(h3);

  const sub = document.createElement('p');
  sub.className = 'card-sub';
  sub.textContent = `${person.species} • ${person.gender}`;
  body.appendChild(sub);

  const badges = document.createElement('div');
  badges.className = 'badges';

  const statusBadge = document.createElement('span');
  statusBadge.className = 'badge';
  statusBadge.textContent = `Status: ${person.status}`;
  badges.appendChild(statusBadge);

  // Exemplo: origem e localização curta
  const originBadge = document.createElement('span');
  originBadge.className = 'badge';
  originBadge.textContent = `Origem: ${person.origin.name}`;
  badges.appendChild(originBadge);

  body.appendChild(badges);
  article.appendChild(body);

  return article;
}

function setStatus(msg){
  statusEl.textContent = msg;
}

// Adiciona múltiplos cards ao container
function renderCards(list){
  const fragment = document.createDocumentFragment();
  list.forEach(person => {
    const card = createCard(person);
    fragment.appendChild(card);
  });
  cardsContainer.appendChild(fragment);
}

// Carregar primeira página
async function init() {
  cardsContainer.innerHTML = '';
  nextPageUrl = API_BASE;
  const characters = await fetchCharacters(nextPageUrl);
  renderCards(characters || []);
}
init();

// Load more
loadMoreBtn.addEventListener('click', async ()=>{
  if (!nextPageUrl) {
    setStatus('Não há mais personagens para carregar.');
    return;
  }
  loadMoreBtn.disabled = true;
  const chars = await fetchCharacters(nextPageUrl);
  renderCards(chars || []);
  loadMoreBtn.disabled = false;
  if (!nextPageUrl) loadMoreBtn.textContent = 'Tudo carregado';
});

// Busca por nome (filtra client-side usando as páginas carregadas)
// Observação: API também aceita filter por nome (ex: ?name=rick), mas aqui mostramos um exemplo simples
searchInput.addEventListener('input', (e)=>{
  const q = e.target.value.toLowerCase().trim();
  // se não digitou nada, re-exibe tudo (recarregar página simples)
  if (!q) {
    // opção simples: recarregar a página (ou limpar e reinit)
    cardsContainer.innerHTML = '';
    init();
    return;
  }

  // filtrar cards atuais pelo texto no nome
  const cards = Array.from(cardsContainer.querySelectorAll('.card'));
  cards.forEach(c=>{
    const title = c.querySelector('.card-title').textContent.toLowerCase();
    c.style.display = title.includes(q) ? '' : 'none';
  });
});
