const fs = require('fs/promises');
const path = require('path');

const FILE = path.join(__dirname, '..', 'data', 'songs.json');

async function readAll() {
    try {
        const text = await fs.readFile(FILE, 'utf-8');
    return JSON.parse(text);
    } catch (err) {
    if (err.code === 'ENOENT') {
        await writeAll([]);
        return [];
    }
    throw err;
    }
}

async function writeAll(songs) {
    await fs.writeFile(FILE, JSON.stringify(songs, null, 2), 'utf-8');
}

module.exports = { readAll, writeAll };

module.exports = {};
