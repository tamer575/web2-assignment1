function sendJson(res, status, obj, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', ...headers });
  res.end(JSON.stringify(obj));
}

function sendError(res, status, message, details) {
  const error = { status, message };
  if (details) error.details = details;
  sendJson(res, status, { error });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const text = Buffer.concat(chunks).toString('utf-8');
      if (!text) return reject({ status: 400, message: 'Body is empty' });
      try {
        const data = JSON.parse(text);
        if (typeof data !== 'object' || data === null || Array.isArray(data)) {
          return reject({ status: 400, message: 'Body must be a JSON object' });
        }
        resolve(data);
      } catch {
        reject({ status: 400, message: 'Invalid JSON' });
      }
    });
    req.on('error', () => reject({ status: 400, message: 'Request error' }));
  });
}

module.exports = { sendJson, sendError, parseBody };