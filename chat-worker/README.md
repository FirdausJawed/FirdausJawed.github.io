# Portfolio assistant — Cloudflare Worker

The backend for the chat widget on [firdausjawed.github.io](https://firdausjawed.github.io/).
It answers recruiter questions about Firdaus's career using retrieval-augmented
generation over a small, curated knowledge base.

## How it works

1. **Retrieve.** The question is scored against the knowledge base two ways —
   BM25 keyword relevance and Workers AI embeddings (`@cf/baai/bge-base-en-v1.5`) —
   and the two rankings are merged with reciprocal rank fusion. If the embedding
   call fails, retrieval falls back to BM25 alone instead of failing the request.
2. **Ground.** The top passages, always led by a profile summary, go into the
   system prompt as data.
3. **Generate.** `@cf/meta/llama-3.3-70b-instruct-fp8-fast` answers in the third
   person, only from that context, and says so when it doesn't know.

## Security

- **No secrets.** Workers AI is reached through the `AI` binding; there is no API key.
- **Origin allowlist.** Only `https://firdausjawed.github.io` may call `/chat`; requests
  without an `Origin` header are rejected.
- **Input limits.** 8 KB body, 600-character message, history filtered to
  `user`/`assistant` roles and capped at six turns, control characters stripped.
- **Rate limiting.** Per-IP limits return `429` with `Retry-After`. The hard
  backstop is the Workers Free plan's daily Workers AI allocation, which fails
  closed rather than billing.
- **Prompt injection.** User text never enters the system role; the prompt
  instructs the model to treat context and user messages as data.
- **Safe errors.** Generic messages only, `no-store` and `nosniff` on every response.

## Endpoints

| Method | Path      | Body / response |
|--------|-----------|-----------------|
| `POST` | `/chat`   | `{ message, history? }` → `{ reply, sources }` |
| `GET`  | `/health` | `{ ok: true }` |

## Deploying

Deployed by Cloudflare Workers Builds from this repository, with the root
directory set to `chat-worker`. Every push to `main` that touches this folder
redeploys. To deploy by hand instead: `npx wrangler deploy` from this folder.

## Tests

```bash
node test/worker.test.mjs
```

21 tests run under plain Node with a mocked AI binding: CORS, origin rejection,
method and content-type checks, body and message limits, retrieval quality,
embedding and model outages, prompt-injection containment, rate limiting, and a
check that the knowledge base contains no email address or phone number.

## Updating what the assistant knows

Edit the `KB` array in `src/worker.js`. Keep every entry to facts Firdaus has
stated or that appear on her résumé and public profiles.
