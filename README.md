# Assignment 1 - Songs API

- Name: Ibraev Tamerlan
- Group: SE-2533
- Last digit of student ID / variant: 7
- Resource: Songs (`/api/songs`)
- Fields: **title** (string), **artist** (string), genre (string), durationSec (integer, > 0)
- Filter: `?artist=`

A simple JSON API built with plain Node.js (`http`, `fs/promises`, `path`, `url`, `crypto`). No Express or other frameworks. Data is saved in `data/songs.json`.

## How to run

You need Node.js 22 or newer.

```bash
npm install
npm start
npm run dev
```

`npm start` starts the server. `npm run dev` starts it and restarts on file changes (`node --watch`). The port comes from `PORT`, default is 3000.

## Project structure

```
src/
  server.js     # creates the server, logger, error handling
  router.js     # matches method + path to a handler
  handlers.js   # one function for each endpoint
  storage.js    # readAll() / writeAll() with fs/promises
  validate.js   # checks song fields
  utils.js      # sendJson(), sendError(), parseBody()
data/
  songs.json    # data (5 songs)
postman/
  assignment1.postman_collection.json
```

## Endpoints

| Method | Path | What it does | Success | Errors |
|---|---|---|---|---|
| GET | `/` | API info | 200 | — |
| GET | `/api/songs` | List all songs, optional filter `?artist=` | 200 | — |
| GET | `/api/songs/:id` | Get one song | 200 | 404 |
| POST | `/api/songs` | Create a song | 201 + `Location` | 400 |
| PUT | `/api/songs/:id` | Replace a song (all required fields) | 200 | 400, 404 |
| PATCH | `/api/songs/:id` | Update only the sent fields | 200 | 400, 404 |
| DELETE | `/api/songs/:id` | Delete a song | 204 | 404 |

An unknown path returns 404. A known path with a wrong method returns 405 with an `Allow` header.

### curl examples

```bash
# API info
curl http://localhost:3000/

# All songs / filter by artist
curl http://localhost:3000/api/songs
curl "http://localhost:3000/api/songs?artist=the%20weeknd"

# One song
curl http://localhost:3000/api/songs/61081a86-27a2-45cf-8feb-483217e0e1db

# Create
curl -i -X POST http://localhost:3000/api/songs \
  -H "Content-Type: application/json" \
  -d '{"title":"The Hills","artist":"The Weeknd","genre":"R&B","durationSec":242}'

# Replace
curl -X PUT http://localhost:3000/api/songs/61081a86-27a2-45cf-8feb-483217e0e1db \
  -H "Content-Type: application/json" \
  -d '{"title":"Blinding Lights","artist":"The Weeknd","genre":"Pop","durationSec":200}'

# Partial update
curl -X PATCH http://localhost:3000/api/songs/61081a86-27a2-45cf-8feb-483217e0e1db \
  -H "Content-Type: application/json" \
  -d '{"durationSec":201}'

# Delete
curl -i -X DELETE http://localhost:3000/api/songs/61081a86-27a2-45cf-8feb-483217e0e1db
```

### Response format

- One record: `{ "data": { ... } }`
- A list: `{ "count": 2, "data": [ ... ] }`
- An error: `{ "error": { "status": 400, "message": "Validation failed", "details": ["..."] } }`

## Postman

The file `postman/assignment1.postman_collection.json` (Collection v2.1) has 7 requests for the endpoints and 4 error cases: invalid JSON, validation error, not found (404), method not allowed (405). The `baseUrl` variable is `http://localhost:3000`. The POST request saves the new song id to `songId`, so run the Endpoints folder in order.

## AI usage

I used Claude (Anthropic) to check the project against the assignment, to get hints for fixing bugs in my code, and to prepare the sample data, the Postman collection and this README. I checked all the code and I can explain it.
