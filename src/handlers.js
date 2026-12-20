const crypto = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validateSong, pickFields } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

const BASE = '/api/songs';

function getInfo(req, res) {
  sendJson(res, 200, {
    data: {
      name: 'Ибраев Тамерлан',
      group: 'SE-2533',
      variant: 7,
      resource: 'songs',
      endpoints: [
        'GET /',
        `GET ${BASE}`,
        `GET ${BASE}/:id`,
        `POST ${BASE}`,
        `PUT ${BASE}/:id`,
        `PATCH ${BASE}/:id`,
        `DELETE ${BASE}/:id`,
      ],
    },
  });
}

async function getAll(req, res, { query }) {
  let songs = await readAll();
  const artist = query.get('artist');
  if (artist !== null) {
    songs = songs.filter((s) => String(s.artist).toLowerCase() === artist.toLowerCase());
  }
  sendJson(res, 200, { count: songs.length, data: songs });
}

async function getById(req, res, { id }) {
  const songs = await readAll();
  const song = songs.find((s) => s.id === id);
  if (!song) return sendError(res, 404, 'Song not found');
  sendJson(res, 200, { data: song });
}

async function create(req, res) {
  const body = await parseBody(req);
  const errors = validateSong(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  const now = new Date().toISOString();
  const song = { id: crypto.randomUUID(), ...pickFields(body), createdAt: now, updatedAt: now };
  const songs = await readAll();
  songs.push(song);
  await writeAll(songs);
  sendJson(res, 201, { data: song }, { Location: `${BASE}/${song.id}` });
}

async function replace(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((s) => s.id === id);
  if (index === -1) return sendError(res, 404, 'Song not found');

  const body = await parseBody(req);
  const errors = validateSong(body);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  const old = songs[index];
  songs[index] = {
    id: old.id,
    ...pickFields(body),
    createdAt: old.createdAt,
    updatedAt: new Date().toISOString(),
  };
  await writeAll(songs);
  sendJson(res, 200, { data: songs[index] });
}

async function update(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((s) => s.id === id);
  if (index === -1) return sendError(res, 404, 'Song not found');

  const body = await parseBody(req);
  const errors = validateSong(body, true);
  if (errors.length) return sendError(res, 400, 'Validation failed', errors);

  songs[index] = { ...songs[index], ...pickFields(body), updatedAt: new Date().toISOString() };
  await writeAll(songs);
  sendJson(res, 200, { data: songs[index] });
}

async function remove(req, res, { id }) {
  const songs = await readAll();
  const index = songs.findIndex((s) => s.id === id);
  if (index === -1) return sendError(res, 404, 'Song not found');

  songs.splice(index, 1);
  await writeAll(songs);
  res.writeHead(204);
  res.end();
}

module.exports = { getInfo, getAll, getById, create, replace, update, remove };