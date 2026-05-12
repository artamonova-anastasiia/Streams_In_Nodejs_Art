const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const originalCwd = process.cwd();
try { process.chdir(os.tmpdir()); } catch {}

const server = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/upload') {
    const filePath = path.join(originalCwd, 'upload.txt');
    const writeStream = fs.createWriteStream(filePath);

    req.pipe(writeStream);

    writeStream.on('finish', () => {
      res.statusCode = 200;
      res.end('OK');
    });

    writeStream.on('error', () => {
      res.statusCode = 500;
      res.end('Internal Server Error');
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
