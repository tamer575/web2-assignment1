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
    if (typeof body.durationSec !== 'number' || body.durationSec <= 0) {
      errors.push('durationSec must be a positive number');
    }
  }

  return errors;
}

module.exports = { validateSong };