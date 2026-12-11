# restaurant

Built with Agent Bera on BERAHOST from the prompt:

> A restaurant website with a menu, photos section and opening hours

## API

- `GET /api/health`
- `GET /api/menu`
- `POST /api/menu`
- `GET /api/menu/1`
- `PUT /api/menu/1`
- `DELETE /api/menu/1`
- `GET /api/photos`
- `POST /api/photos`
- `GET /api/photos/1`
- `GET /api/hours`
- `PUT /api/hours/1`

## Run

```
npm install
npm start
```

The server listens on `process.env.PORT`. Data is stored in Postgres when DATABASE_URL is set, otherwise in memory (resetting on restart).
