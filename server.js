import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 8080);
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const CHESSCOM_HEADERS = {
  'User-Agent': 'OnyxCoach/1.0 (contact: local-chess-review)',
  'Accept': 'application/json'
};

app.use(express.json({ limit: '1mb' }));
app.use('/api', (_req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (_req.method === 'OPTIONS') {
    res.sendStatus(204);
    return;
  }
  next();
});

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Lightweight avatar lookup for opponent cards
app.get('/api/chesscom/avatar/:username', async (req, res) => {
  const raw = String(req.params.username || '').trim().toLowerCase();
  if (!/^[a-z0-9_-]{2,32}$/i.test(raw)) {
    return res.json({ avatar: null });
  }
  try {
    const r = await fetch(`https://api.chess.com/pub/player/${encodeURIComponent(raw)}`, {
      headers: CHESSCOM_HEADERS
    });
    if (!r.ok) return res.json({ avatar: null });
    const data = await r.json();
    res.json({ avatar: data.avatar || null });
  } catch {
    res.json({ avatar: null });
  }
});

// Proxy Chess.com player profile + recent archives (latest up to 2 months, max ~40 games)
app.get('/api/chesscom/player/:username', async (req, res) => {
  const raw = String(req.params.username || '').trim().toLowerCase();
  if (!/^[a-z0-9_-]{2,32}$/i.test(raw)) {
    return res.status(400).json({ error: 'Please enter a valid Chess.com username.' });
  }

  try {
    const [profileRes, statsRes, archivesRes] = await Promise.all([
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(raw)}`, { headers: CHESSCOM_HEADERS }),
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(raw)}/stats`, { headers: CHESSCOM_HEADERS }),
      fetch(`https://api.chess.com/pub/player/${encodeURIComponent(raw)}/games/archives`, { headers: CHESSCOM_HEADERS })
    ]);

    if (profileRes.status === 404 || archivesRes.status === 404) {
      return res.status(404).json({ error: `Chess.com player "${raw}" was not found.` });
    }
    if (!archivesRes.ok) {
      return res.status(502).json({ error: 'Chess.com API is temporarily unavailable. Try pasting a PGN instead.' });
    }

    const profile = profileRes.ok ? await profileRes.json() : { username: raw };
    const stats = statsRes.ok ? await statsRes.json() : {};
    const archivesData = await archivesRes.json();
    const archiveUrls = Array.isArray(archivesData.archives) ? archivesData.archives : [];

    const searchedAvatar = profile.avatar || null;
    const recentUrls = archiveUrls.slice(-2).reverse();
    const games = [];

    for (const url of recentUrls) {
      if (games.length >= 40) break;
      const monthRes = await fetch(url, { headers: CHESSCOM_HEADERS });
      if (!monthRes.ok) continue;
      const monthJson = await monthRes.json();
      const monthGames = Array.isArray(monthJson.games) ? monthJson.games : [];
      for (let i = monthGames.length - 1; i >= 0; i--) {
        const g = monthGames[i];
        if (!g || g.rules !== 'chess' || !g.pgn) continue;
        const wName = g.white?.username || 'White';
        const bName = g.black?.username || 'Black';
        games.push({
          id: g.uuid || g.url || `${g.end_time}-${i}`,
          url: g.url,
          endTime: g.end_time,
          timeClass: g.time_class || 'rapid',
          timeControl: g.time_control || '',
          rated: Boolean(g.rated),
          pgn: g.pgn,
          white: {
            username: wName,
            rating: g.white?.rating || 800,
            result: g.white?.result || '',
            avatar: wName.toLowerCase() === raw ? searchedAvatar : null
          },
          black: {
            username: bName,
            rating: g.black?.rating || 800,
            result: g.black?.result || '',
            avatar: bName.toLowerCase() === raw ? searchedAvatar : null
          }
        });
        if (games.length >= 40) break;
      }
    }

    res.json({
      profile: {
        username: profile.username || raw,
        avatar: searchedAvatar,
        title: profile.title || null,
        ratings: {
          rapid: stats.chess_rapid?.last?.rating || null,
          blitz: stats.chess_blitz?.last?.rating || null,
          bullet: stats.chess_bullet?.last?.rating || null
        }
      },
      games
    });
  } catch {
    res.status(502).json({
      error: 'Could not reach Chess.com right now. Check connection or paste a PGN.'
    });
  }
});

// Proxy Lichess public game import by ID or URL fallback
app.get('/api/lichess/game/:gameId', async (req, res) => {
  const gameId = String(req.params.gameId || '').trim().replace(/[^a-zA-Z0-9]/g, '').slice(0, 12);
  if (gameId.length < 8) {
    return res.status(400).json({ error: 'Invalid Lichess game ID.' });
  }
  try {
    const r = await fetch(`https://lichess.org/game/export/${gameId}?clocks=false&evals=false`, {
      headers: { Accept: 'application/x-chess-pgn', 'User-Agent': 'OnyxCoach/1.0' }
    });
    if (!r.ok) {
      return res.status(r.status === 404 ? 404 : 502).json({ error: 'Could not load Lichess game.' });
    }
    const pgn = await r.text();
    res.json({ pgn });
  } catch {
    res.status(502).json({ error: 'Could not reach Lichess right now.' });
  }
});

// Proxy Chess.com Daily Puzzle
app.get('/api/chesscom/daily-puzzle', async (_req, res) => {
  try {
    const r = await fetch('https://api.chess.com/pub/puzzle', { headers: CHESSCOM_HEADERS });
    if (!r.ok) {
      return res.status(502).json({ error: 'Could not load Daily Challenge from Chess.com.' });
    }
    const data = await r.json();
    res.setHeader('Cache-Control', 'public, max-age=900');
    res.json({
      title: data.title || 'Daily Tactical Challenge',
      url: data.url || '',
      fen: data.fen || '',
      pgn: data.pgn || '',
      publishTime: data.publish_time || null
    });
  } catch {
    res.status(502).json({ error: 'Could not reach Chess.com Daily Challenge right now.' });
  }
});

// Serve static Vite build & WASM engine with proper MIME types
const distDir = path.join(__dirname, 'dist');
app.get('/OnyxCoach.apk', (_req, res) => {
  const apkPath = path.join(distDir, 'OnyxCoach.apk');
  res.setHeader('Content-Type', 'application/vnd.android.package-archive');
  res.download(apkPath, 'OnyxCoach.apk');
});

app.use(express.static(distDir, {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.wasm')) {
      res.setHeader('Content-Type', 'application/wasm');
    } else if (filePath.endsWith('.apk')) {
      res.setHeader('Content-Type', 'application/vnd.android.package-archive');
      res.setHeader('Content-Disposition', 'attachment; filename="OnyxCoach.apk"');
    }
  }
}));

// SPA fallback
app.get('/{*splat}', (_req, res) => {
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`OnyxCoach server listening at http://localhost:${PORT}`);
});
