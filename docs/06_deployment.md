# 06 — Deployment

## 1. Production (own server) — live

The site is deployed and live at **https://tsis.systeam.kz**, hosted on the owner's own server
(not on a third-party provider).

- **Web server:** nginx, serving the static files directly from the repository's `src/` directory
  (vhost `tsis.systeam.kz`). No application server, database or environment variables — it is a
  static site.
- **Why serve from `src/`:** the nginx `root` is the `src/` folder, and `.git/` sits one level
  **above** it, so the Git history is not web-reachable. The shared `snippets/deny-sensitive.conf`
  is also included as defence in depth. Verified on the live host: `GET /.git/HEAD → 404`.
- **HTTPS:** a Let's Encrypt certificate (via certbot) terminates TLS; it auto-renews. Plain HTTP
  redirects to HTTPS with `301`.
- **Launch date:** 2026-12-01 (certificate issued and site made live the same day).

### How files are updated

Because nginx serves `src/` directly, updating the site is just updating the files and reloading
is not even required for static content:

1. Change files under `src/` and commit (history stays in Git / GitHub).
2. `git pull` on the server (or edit in place) — nginx serves the new files immediately.
3. No build step, no upload step, no FTP.

### Live checks (2026-12-01)

Run against the live URL, not a local copy:

| Check | Result |
| --- | --- |
| `https://tsis.systeam.kz/` | `200` |
| `https://tsis.systeam.kz/privacy.html` | `200` |
| `http://tsis.systeam.kz/` → HTTPS | `301` |
| `https://tsis.systeam.kz/.git/HEAD` (must not leak) | `404` |
| Automated suite against the live host (`TARGET_URL=https://tsis.systeam.kz node tools/test_site.cjs`) | **22 / 22 PASS** |

## 2. InfinityFree — proposed but NOT used

The assignment suggested free hosting (InfinityFree, static or PHP). The owner decided **not** to use
InfinityFree. The site is hosted on the owner's own server instead.

**Why:** the owner already runs a server with nginx and wildcard TLS, so hosting there gives full
control over the domain, the certificate and the files, with no third-party account, no ads or
injected scripts that free hosts can add, and no FTP upload step.

**Difference from the assignment:** instead of uploading the contents of `src/` into an InfinityFree
`htdocs/` folder, the same static files are served by nginx from `src/` on the owner's server at
`https://tsis.systeam.kz`. The site itself — plain static HTML/CSS/JS, no build step — is unchanged
and would still run on InfinityFree without modification; only the host differs.

## 3. Pre-push secret & data scan (T21)

Before each push to the public repository, the working tree and history were scanned for secrets and
private data (tokens, keys, `.env`, phone/address). Result: **clean** — the repo contains only the
public site, docs, the test harness and evidence. The only email is the public university address
the owner chose to publish.

## 4. HTTPS, security, resilience

- HTTPS everywhere; no `http://` assets (T08); HTTP→HTTPS redirect.
- No user input / no back end → no injection surface; the only stored value (language) is
  allowlist-validated.
- Resilience: `localStorage` wrapped in `try/catch`; default-language content present without JS.
- Backup/rollback: full history in Git and on GitHub; any release can be restored with
  `git checkout v1.0`.

## 5. Release & versioning

- The launch commit is tagged **`v1.0`**.
- `site_url` in `submission.json` and `submission/04_Demo.txt` already point to the live production
  URL `https://tsis.systeam.kz`; there is no later upload step to wait for.
