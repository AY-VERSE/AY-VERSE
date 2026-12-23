const http = require('http');
const Logger = require('./logger');

const logger = new Logger();

logger.on('messageLogged', (data) => {
  console.log('[https://ay-verse.github.io/AY-VERSE/]', data.timestamp, '-', data.message);
});

const users = {
  'Aung Lin Oo': process.env.APP_PASS_1,
  'Yu Myat Thwe': process.env.APP_PASS_2
};

if (process.env.USERS_JSON) {
  try {
    const parsed = JSON.parse(process.env.USERS_JSON);
    Object.assign(users, parsed);
  } catch {
    logger.log('Warning: failed to parse USERS_JSON, using env users');
  }
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/api/login' && req.method === 'POST') {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', () => {
      try {
        const parsed = JSON.parse(body || '{}');
        const username = typeof parsed.username === 'string' ? parsed.username.trim() : '';
        const password = typeof parsed.password === 'string' ? parsed.password : '';

        const expectedPass = Object.prototype.hasOwnProperty.call(users, username)
          ? users[username]
          : null;

        if (expectedPass && password === expectedPass) {
          logger.log(`Login success: ${username}`);
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: true, user: username }));
        } else {
          logger.log(`Login failed: ${username || 'unknown'}`);
          res.writeHead(401, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, message: 'Invalid username or password' }));
        }
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, message: 'Invalid request format' }));
      }
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
});

server.on('connection', () => {
  logger.log('New connection...');
});

const PORT = process.env.PORT || 5500;
server.listen(PORT, () => {
  logger.log(`Listening on port ${PORT}...`);
});