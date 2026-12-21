# 7.3P – Socket Programming

SIT725 Applied Software Engineering, Task 7.3P.

A live stock board for a small campus shop, built with Express and Socket.IO. When one shopper buys or restocks an item, the stock count changes in every open browser without a page refresh.

## How to run

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
cd 7.3P
npm install
npm start
```

Open <http://localhost:3000> in two browser windows and buy an item in one of them.

On Windows PowerShell, if `npm` is blocked by the script execution policy, use `npm.cmd` instead.

## Socket events

| Event | Direction | Sent to | Purpose |
|-------|-----------|---------|---------|
| `welcome` | Server to client | The new shopper | Shopper name and the current stock |
| `shoppers-online` | Server to client | Everyone | Number of connected shoppers |
| `buy-item` | Client to server | Server | Buy one of an item |
| `restock-item` | Client to server | Server | Add five of an item, up to 20 |
| `stock-changed` | Server to client | Everyone | New stock count for one item |
| `low-stock` | Server to client | Everyone except the buyer | Warning when three or fewer are left |
| `activity` | Server to client | Everyone | Joined, left, bought and restocked messages |
| `request-failed` | Server to client | The shopper who asked | Sold out, fully stocked or unknown item |

Stock is kept in memory, so it resets when the server restarts.
