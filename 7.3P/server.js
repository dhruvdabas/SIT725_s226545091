const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;
const LOW_STOCK = 3;
const RESTOCK_AMOUNT = 5;
const MAX_STOCK = 20;

const items = [
  { id: 1, name: 'Notebook', price: 4.5, stock: 8 },
  { id: 2, name: 'USB Drive', price: 12, stock: 5 },
  { id: 3, name: 'Water Bottle', price: 18, stock: 4 },
  { id: 4, name: 'Desk Lamp', price: 32, stock: 2 }
];

let nextShopper = 1;

app.use(express.static(__dirname + '/public'));

function findItem(id) {
  return items.find((item) => item.id === id);
}

function sendActivity(message) {
  const time = new Date().toLocaleTimeString('en-AU');
  io.emit('activity', { time, message });
  console.log(`[${time}] ${message}`);
}

function sendShopperCount() {
  io.emit('shoppers-online', io.of('/').sockets.size);
}

io.on('connection', (socket) => {
  const shopper = `Shopper ${nextShopper++}`;

  socket.emit('welcome', { shopper, items, lowStock: LOW_STOCK });
  sendShopperCount();
  sendActivity(`${shopper} joined`);

  socket.on('buy-item', (id) => {
    const item = findItem(id);
    if (!item) {
      return socket.emit('request-failed', 'That item does not exist.');
    }
    if (item.stock === 0) {
      return socket.emit('request-failed', `${item.name} is sold out.`);
    }

    item.stock -= 1;
    io.emit('stock-changed', { id: item.id, stock: item.stock });
    sendActivity(`${shopper} bought 1 ${item.name} (${item.stock} left)`);

    if (item.stock > 0 && item.stock <= LOW_STOCK) {
      socket.broadcast.emit('low-stock', `Hurry! Only ${item.stock} left: ${item.name}`);
    }
  });

  socket.on('restock-item', (id) => {
    const item = findItem(id);
    if (!item) {
      return socket.emit('request-failed', 'That item does not exist.');
    }
    if (item.stock >= MAX_STOCK) {
      return socket.emit('request-failed', `${item.name} is already fully stocked.`);
    }

    item.stock = Math.min(item.stock + RESTOCK_AMOUNT, MAX_STOCK);
    io.emit('stock-changed', { id: item.id, stock: item.stock });
    sendActivity(`${shopper} restocked ${item.name} (${item.stock} in stock)`);
  });

  socket.on('disconnect', () => {
    sendShopperCount();
    sendActivity(`${shopper} left`);
  });
});

server.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
