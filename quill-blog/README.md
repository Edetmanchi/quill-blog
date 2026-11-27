# quill-blog

Team blog for Quill. Next.js 14 (app router), articles served from `/api/articles`.

## Running locally

```
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The API adds artificial latency per category so local behaviour is closer to prod. Set `ARTICLES_LATENCY=off` to disable it.

## API

`GET /api/articles?category=<slug>`

```json
{
  "category": "design",
  "count": 4,
  "articles": [ { "id": "b1", "slug": "...", "title": "...", "category": "design", ... } ]
}
```

Valid slugs: `all`, `engineering`, `design`, `product`, `devops`, `culture`. Unknown slugs return `400`.

## Monitoring

Sentry is wired up through `@sentry/nextjs`. Fill in the `SENTRY_*` vars in `.env.local` to enable it.
