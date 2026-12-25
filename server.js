// Source - https://stackoverflow.com/a/60549859
// Posted by Carlos Vallejo
// Retrieved 2026-07-18, License - CC BY-SA 4.0

const express = require('express');
const http = require('http');
const path = require('path');

const app = express();

const port = process.env.PORT || 3001;

const root = path.join(__dirname, 'dist/coras_speech_therapy/browser');

app.use(express.static(root));

// Angular routes such as /impressum exist only in the client; missing files must stay 404.
app.use((req, res, next) => {
  const isPage = ['GET', 'HEAD'].includes(req.method) && !path.extname(req.path);
  if (!isPage) return next();
  res.sendFile('index.html', { root });
});

const server = http.createServer(app);

server.listen(port, () => console.log(`App running on: http://localhost:${port}`));
