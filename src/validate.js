const FIELDS = ['title', 'artist', 'genre', 'durationSec'];

function validateSong(body, partial = false) {
  const errors = [];

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title is required and must be a non-empty string');
    }
  }

  if (!partial || body.artist !== undefined) {
    if (typeof body.artist !== 'string' || body.artist.trim() === '') {
      errors.push('artist is required and must be a non-empty string');
    }
  }

  if (body.genre !== undefined && typeof body.genre !== 'string') {
    errors.push('genre must be a string');
  }

  if (body.durationSec !== undefined) {
    if (!Number.isInteger(body.durationSec) || body.durationSec <= 0) {
      errors.push('durationSec must be an integer greater than 0');
    }
  }

  return errors;
}

function pickFields(body) {
  const song = {};
  for (const field of FIELDS) {
    if (body[field] !== undefined) song[field] = body[field];
  }
  return song;
}

module.exports = { validateSong, pickFields };