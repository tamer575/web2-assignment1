const handlers = require('./handlers');
const { sendError } = require('./utils');

const routes = [
  { path: /^\/$/, methods: { GET: handlers.getInfo } },
  { path: /^\/api\/songs$/, methods: { GET: handlers.getAll, POST: handlers.create } },
  {
    path: /^\/api\/songs\/([^/]+)$/,
    methods: {
      GET: handlers.getById,
      PUT: handlers.replace,
      PATCH: handlers.update,
      DELETE: handlers.remove,
    },
  },
];

async function route(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname.length > 1 ? url.pathname.replace(/\/$/, '') : url.pathname;

  for (const r of routes) {
    const match = pathname.match(r.path);
    if (!match) continue;

    const handler = r.methods[req.method];
    if (!handler) {
      res.setHeader('Allow', Object.keys(r.methods).join(', '));
      return sendError(res, 405, `Method ${req.method} not allowed`);
    }
    return handler(req, res, { id: match[1], query: url.searchParams });
  }

  sendError(res, 404, 'Route not found');
}

module.exports = { route };

