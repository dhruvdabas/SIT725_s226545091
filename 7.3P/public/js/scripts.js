const socket = io();

const connection = document.getElementById('connection');
const notice = document.getElementById('notice');
const itemList = document.getElementById('items');
const activityList = document.getElementById('activity');

const MAX_ACTIVITY = 8;
let lowStock = 0;
let noticeTimer;

function showNotice(message, type) {
  notice.textContent = message;
  notice.className = type;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.textContent = '';
    notice.className = '';
  }, 5000);
}

function showStock(card, stock) {
  const label = card.querySelector('.stock');
  label.textContent = stock === 0 ? 'Sold out' : `${stock} in stock`;
  card.classList.toggle('low', stock > 0 && stock <= lowStock);
  card.classList.toggle('sold-out', stock === 0);
  card.querySelector('.buy').disabled = stock === 0;
}

function createCard(item) {
  const card = document.createElement('article');
  card.dataset.id = item.id;
  card.innerHTML = `
    <h3></h3>
    <p class="price"></p>
    <p class="stock"></p>
    <button class="buy">Buy 1</button>
    <button class="restock">Restock</button>
  `;
  card.querySelector('h3').textContent = item.name;
  card.querySelector('.price').textContent = `$${item.price.toFixed(2)}`;
  card.querySelector('.buy').addEventListener('click', () => socket.emit('buy-item', item.id));
  card.querySelector('.restock').addEventListener('click', () => socket.emit('restock-item', item.id));
  showStock(card, item.stock);
  return card;
}

socket.on('connect', () => {
  connection.textContent = 'Connected';
  connection.className = 'badge online';
});

socket.on('disconnect', () => {
  connection.textContent = 'Disconnected';
  connection.className = 'badge offline';
  itemList.querySelectorAll('button').forEach((button) => { button.disabled = true; });
});

socket.on('welcome', (data) => {
  lowStock = data.lowStock;
  document.getElementById('shopper').textContent = data.shopper;
  itemList.replaceChildren(...data.items.map(createCard));
});

socket.on('shoppers-online', (count) => {
  document.getElementById('online').textContent = count;
});

socket.on('stock-changed', ({ id, stock }) => {
  const card = itemList.querySelector(`[data-id="${id}"]`);
  if (!card) return;
  showStock(card, stock);
  card.classList.remove('changed');
  void card.offsetWidth;
  card.classList.add('changed');
});

socket.on('activity', ({ time, message }) => {
  const entry = document.createElement('li');
  entry.textContent = `${time} - ${message}`;
  activityList.prepend(entry);
  while (activityList.children.length > MAX_ACTIVITY) {
    activityList.lastElementChild.remove();
  }
});

socket.on('low-stock', (message) => showNotice(message, 'warning'));
socket.on('request-failed', (message) => showNotice(message, 'error'));

window.addEventListener('pagehide', () => socket.disconnect());
window.addEventListener('pageshow', (event) => {
  if (event.persisted) socket.connect();
});
