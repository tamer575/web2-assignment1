
const { sendJson } = require('./utils');

async function route(req, res) {
  sendJson(res, 404, { error: { status: 404, message: 'Not found' } });
}

module.exports = { route };
