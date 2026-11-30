require('dotenv').config();
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function findFile(reqPath) {
  let target = reqPath.split('?')[0];
  if (target === '/' || target === '') {
    target = '/index.html';
  }

  // Coba beberapa kemungkinan path (__dirname vs process.cwd() di Vercel Lambda)
  const candidates = [
    path.join(__dirname, target),
    path.join(process.cwd(), target),
    path.join(__dirname, `${target}.html`),
    path.join(process.cwd(), `${target}.html`)
  ];

  for (const c of candidates) {
    if (fs.existsSync(c)) {
      try {
        const stat = fs.statSync(c);
        if (stat.isFile()) return c;
      } catch (e) {}
    }
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let pathname = parsedUrl.pathname;

  // 1. Tangani Rute API Serverless (/api/...)
  if (pathname.startsWith('/api/')) {
    const apiFile = pathname.replace(/^\/api\//, '').split('/')[0].replace(/\.js$/, '');
    
    let apiFilePath = path.join(__dirname, 'api', `${apiFile}.js`);
    if (!fs.existsSync(apiFilePath)) {
      apiFilePath = path.join(process.cwd(), 'api', `${apiFile}.js`);
    }

    if (fs.existsSync(apiFilePath)) {
      req.query = Object.fromEntries(parsedUrl.searchParams.entries());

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

  // 2. Tangani File Statis (index.html, checkout.html, lacak.html, assets, dll)
  const resolvedPath = findFile(pathname);

  if (resolvedPath) {
    try {
      const content = fs.readFileSync(resolvedPath);
      const ext = path.extname(resolvedPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Length': Buffer.byteLength(content),
        'Access-Control-Allow-Origin': '*'
      });
      res.end(content);
      return;
    } catch (readErr) {
      console.error('File read error:', readErr);
    }
  }

  // Fallback 404
  res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`<h1>404 Not Found</h1><p>Halaman tidak ditemukan: ${pathname}</p>`);
});

// Hanya jalankan server.listen jika berjalan lokal di komputer (bukan di Vercel Lambda)
if (!process.env.VERCEL) {
  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Topupku local server berjalan di: http://localhost:${PORT}`);
  });
}

module.exports = server;
