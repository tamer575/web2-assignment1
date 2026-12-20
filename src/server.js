
const http = require('http');
const { route } = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();
  res.on('finish', () => {
    const ms = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${ms}ms`);
  });

  try {
    await route(req, res);
  } catch (err) {
    if (res.headersSent) return;
    if (err.status === 400) {
      return sendError(res, 400, err.message);
    }
    console.error(err);
    sendError(res, 500, 'Internal server error');
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
