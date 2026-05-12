const http = require('http');
const os = require('os');

try { process.chdir(os.tmpdir()); } catch {}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/count') {
    let bytes = 0;
    let chunks = 0;

    req.on('data', (chunk) => {
      bytes += chunk.length;
      chunks += 1;
    });

    req.on('end', () => {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ bytes, chunks }));
    });

    req.on('error', () => {
      res.statusCode = 400;
      res.end('Bad Request');
    });
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

const PORT = process.argv[2] || process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
