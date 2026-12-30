import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { exec } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const LEGACY_PROGRESS_FILE = path.join(__dirname, 'progreso.json');
const SYLLABUS_ROOT =
  process.env.SYLLABUS_DIR ||
  'C:\\Users\\Usuario\\Desktop\\oposición auxliar administrativo del estado\\temario';

const VALID_PROFILES = ['hugo', 'alba'];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
};

function sanitizeProfile(raw) {
  const clean = String(raw || 'hugo').toLowerCase().trim();
  return VALID_PROFILES.includes(clean) ? clean : 'hugo';
}

function getProfilePaths(profileId) {
  const p = sanitizeProfile(profileId);
  return {
    primary: path.join(__dirname, `progreso_${p}.json`),
    backup: path.join(__dirname, `progreso_${p}.backup.json`),
  };
}

function resolveTopicPdf(topicId) {
  const match = /^B([12])-T(\d{2})$/i.exec(topicId);
  if (!match || !fs.existsSync(SYLLABUS_ROOT)) return null;
  const blockNum = match[1];
  const topicNum = match[2];

  try {
    const subdirs = fs.readdirSync(SYLLABUS_ROOT, { withFileTypes: true });
    const blockDir = subdirs.find(
      (d) => d.isDirectory() && d.name.startsWith(`0${blockNum} -`)
    );
    if (!blockDir) return null;

    const fullBlockPath = path.join(SYLLABUS_ROOT, blockDir.name);
    const files = fs.readdirSync(fullBlockPath);
    const pdfFile = files.find(
      (f) => f.toLowerCase().endsWith('.pdf') && f.startsWith(`${topicNum} -`)
    );
    if (!pdfFile) return null;
    return path.join(fullBlockPath, pdfFile);
  } catch {
    return null;
  }
}

function readProgressFromDisk(profileId = 'hugo') {
  const p = sanitizeProfile(profileId);
  const { primary, backup } = getProfilePaths(p);

  // Seamless one-time migration: Hugo inherits existing progreso.json automatically
  const candidates =
    p === 'hugo'
      ? [primary, backup, LEGACY_PROGRESS_FILE]
      : [primary, backup];

  for (const candidate of candidates) {
    if (!fs.existsSync(candidate)) continue;
    try {
      const raw = fs.readFileSync(candidate, 'utf8');
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && parsed.planConfig) {
        // If Hugo read from legacy progreso.json and progreso_hugo.json doesn't exist yet, materialize it
        if (p === 'hugo' && candidate === LEGACY_PROGRESS_FILE && !fs.existsSync(primary)) {
          try {
            fs.copyFileSync(LEGACY_PROGRESS_FILE, primary);
          } catch {
            // Non-fatal
          }
        }
        return parsed;
      }
    } catch {
      // Try next candidate
    }
  }
  return null;
}

function writeProgressToDisk(stateObj, profileId = 'hugo') {
  if (!stateObj || typeof stateObj !== 'object' || !stateObj.planConfig) {
    throw new Error('Formato de estado inválido');
  }
  const p = sanitizeProfile(profileId);
  const { primary, backup } = getProfilePaths(p);
  const serialized = JSON.stringify(stateObj, null, 2);
  const tmpFile = `${primary}.tmp`;

  if (fs.existsSync(primary)) {
    try {
      fs.copyFileSync(primary, backup);
    } catch {
      // Non-fatal
    }
  }

  // Atomic write via temp file + rename
  fs.writeFileSync(tmpFile, serialized, 'utf8');
  fs.renameSync(tmpFile, primary);

  // Also keep legacy progreso.json updated for Hugo for backwards compatibility
  if (p === 'hugo') {
    try {
      const legacyTmp = `${LEGACY_PROGRESS_FILE}.tmp`;
      fs.writeFileSync(legacyTmp, serialized, 'utf8');
      fs.renameSync(legacyTmp, LEGACY_PROGRESS_FILE);
    } catch {
      // Non-fatal
    }
  }
}

if (!fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  console.error('No se encontró la carpeta dist/. Ejecuta primero: npm run build');
  process.exit(1);
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
  const urlPath = decodeURIComponent(parsedUrl.pathname);

  // Return all profiles' progress for the Hugo vs Alba live Ranking
  if (urlPath === '/api/profiles/all' && req.method === 'GET') {
    const hugo = readProgressFromDisk('hugo');
    const alba = readProgressFromDisk('alba');
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    res.end(JSON.stringify({ hugo, alba }));
    return;
  }

  // Persistent disk progress API: GET /api/progress?profile=hugo|alba & POST /api/progress?profile=hugo|alba
  if (urlPath === '/api/progress') {
    const profileId = sanitizeProfile(parsedUrl.searchParams.get('profile'));
    const { primary } = getProfilePaths(profileId);

    if (req.method === 'GET') {
      const state = readProgressFromDisk(profileId);
      res.writeHead(200, {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      res.end(
        JSON.stringify({
          exists: Boolean(state),
          profile: profileId,
          state,
          filePath: primary,
        })
      );
      return;
    }

    if (req.method === 'POST') {
      const chunks = [];
      let totalBytes = 0;
      const MAX_BYTES = 10 * 1024 * 1024; // 10 MB

      req.on('data', (chunk) => {
        totalBytes += chunk.length;
        if (totalBytes <= MAX_BYTES) {
          chunks.push(chunk);
        }
      });

      req.on('end', () => {
        if (totalBytes > MAX_BYTES) {
          res.writeHead(413, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Archivo demasiado grande' }));
          return;
        }
        try {
          const raw = Buffer.concat(chunks).toString('utf8');
          const payload = JSON.parse(raw);
          const stateObj = payload && payload.state ? payload.state : payload;
          writeProgressToDisk(stateObj, profileId);
          res.writeHead(200, {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store',
          });
          res.end(
            JSON.stringify({
              ok: true,
              profile: profileId,
              savedAt: new Date().toISOString(),
              filePath: primary,
            })
          );
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: String(err?.message || err) }));
        }
      });
      return;
    }

    res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: 'Método no permitido' }));
    return;
  }

  // Serve full Persevera 2026 PDFs inline: /pdfs/B1-T01.pdf .. /pdfs/B2-T12.pdf
  const pdfMatch = /^\/pdfs\/(B[12]-T\d{2})\.pdf$/i.exec(urlPath);
  if (pdfMatch) {
    const pdfPath = resolveTopicPdf(pdfMatch[1].toUpperCase());
    if (!pdfPath || !fs.existsSync(pdfPath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('PDF del tema no encontrado en la carpeta de temario.');
      return;
    }
    const stat = fs.statSync(pdfPath);
    const filename = path.basename(pdfPath);
    res.writeHead(200, {
      'Content-Type': 'application/pdf',
      'Content-Length': stat.size,
      'Content-Disposition': `inline; filename*=UTF-8''${encodeURIComponent(filename)}`,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(pdfPath).pipe(res);
    return;
  }

  let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Acceso denegado');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

const START_PORT = Number(process.env.PORT) || 4173;
const NO_OPEN = process.argv.includes('--no-open');

function startListening(port) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      startListening(port + 1);
    } else {
      console.error(err);
      process.exit(1);
    }
  });
  server.listen(port, '127.0.0.1', () => {
    const url = `http://localhost:${port}`;
    console.log('');
    console.log('  ====================================================');
    console.log('   OpoAuxiliar AGE 2026 — Servidor local iniciado');
    console.log(`   Abre en tu navegador: ${url}`);
    console.log('   Perfiles activos: Hugo (progreso_hugo.json) & Alba (progreso_alba.json)');
    console.log('   Temario completo PDF enlazado automáticamente.');
    console.log('   Mantén esta ventana abierta mientras estudias.');
    console.log('   Pulsa Ctrl + C para cerrar.');
    console.log('  ====================================================');
    console.log('');
    if (!NO_OPEN && process.platform === 'win32') {
      exec(`start "" "${url}"`);
    }
  });
}

startListening(START_PORT);
