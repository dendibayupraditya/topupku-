require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain'
};

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  let pathname = parsedUrl.pathname;

  // 1. Tangani Rute API Serverless (/api/...)
  if (pathname.startsWith('/api/')) {
    const apiFile = pathname.replace(/^\/api\//, '').split('/')[0].replace(/\.js$/, '');
    const apiFilePath = path.join(__dirname, 'api', `${apiFile}.js`);

    if (fs.existsSync(apiFilePath)) {
      // Parse query string
      req.query = Object.fromEntries(parsedUrl.searchParams.entries());

      // Parse JSON body jika method POST/PUT/PATCH
      let bodyData = '';
      req.on('data', chunk => {
        bodyData += chunk.toString();
      });

      req.on('end', async () => {
        if (bodyData) {
          try {
            req.body = JSON.parse(bodyData);
          } catch (e) {
            req.body = bodyData;
          }
        } else {
          req.body = {};
        }

        // Mock method status dan json khas Vercel/Express
        res.status = function (code) {
          this.statusCode = code;
          return this;
        };

        res.json = function (obj) {
          this.setHeader('Content-Type', 'application/json; charset=utf-8');
          this.end(JSON.stringify(obj));
        };

        try {
          delete require.cache[require.resolve(apiFilePath)];
          const handler = require(apiFilePath);
          await handler(req, res);
        } catch (handlerErr) {
          console.error(`API Error in ${apiFile}:`, handlerErr);
          if (!res.writableEnded) {
            res.status(500).json({ success: false, error: handlerErr.message });
          }
        }
      });
      return;
    }
  }

  // 2. Tangani File Statis
  if (pathname === '/') {
    pathname = '/index.html';
  }

  let filePath = path.join(__dirname, pathname);

  // Jika file tanpa ekstensi diminta (misal: /checkout atau /lacak), otomatis arahkan ke .html
  if (!fs.existsSync(filePath) && fs.existsSync(filePath + '.html')) {
    filePath = filePath + '.html';
    pathname = pathname + '.html';
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<h1>404 Not Found</h1><p>Halaman tidak ditemukan: ${pathname}</p>`);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Topupku local server berjalan di: http://localhost:${PORT}`);
});
