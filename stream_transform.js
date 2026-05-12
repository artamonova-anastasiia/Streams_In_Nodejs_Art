const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');
const url = require('url');
const { Transform } = require('stream');

const originalCwd = process.cwd();
try { process.chdir(os.tmpdir()); } catch {}

const upperCaseTransform = () => new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  },
});

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === 'GET' && parsedUrl.pathname === '/upper') {
    const fileName = parsedUrl.query.fileName;

    if (!fileName) {
      res.statusCode = 400;
      return res.end('Bad Request: fileName is required');
    }

    const filePath = path.join(originalCwd, fileName);

    fs.access(filePath, fs.constants.F_OK, (err) => {
      if (err) {
        res.statusCode = 400;
        return res.end('Bad Request: file does not exist');
      }

      res.statusCode = 200;

      const readStream = fs.createReadStream(filePath);
      readStream.pipe(upperCaseTransform()).pipe(res);

      readStream.on('error', () => {
        res.statusCode = 400;
        res.end('Bad Request');
      });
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
