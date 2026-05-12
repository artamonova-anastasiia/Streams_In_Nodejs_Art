const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const url = require('url');

const originalCwd = process.cwd();
try { process.chdir(os.tmpdir()); } catch {}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/missing-file') {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.statusCode = 400;
      return res.end('Bad Request: fileName is required');
    }

    const filePath = path.join(originalCwd, fileName);
    const stream = fs.createReadStream(filePath);

    stream.on('open', () => {
      res.statusCode = 200;
      stream.pipe(res);
    });

    stream.on('error', () => {
      if (!res.headersSent) {
        res.statusCode = 500;
        res.end('Internal Server Error: could not read file');
      } else {
        res.destroy();
      }
    });
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.on('clientError', (err, socket) => {
  if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
});

const PORT = process.argv[2] || process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
