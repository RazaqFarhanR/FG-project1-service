const http = require('http');
const app = require('./app');
const { initWebsocket } = require('./modules/websocket/socket.io');
require('dotenv').config();

const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

// Init Socket.io
initWebsocket(server);

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
