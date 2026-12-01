# 06 — Deployment

## 1. Production (InfinityFree)

The site is plain static files, so production hosting is InfinityFree (free static/PHP hosting).

Steps for the owner:
1. Create/choose the InfinityFree account and domain/subdomain (owner does this — not automated).
2. Open the File Manager (or FTP) and go to `htdocs/`.
3. Upload the **contents of `src/`** into `htdocs/` so that `htdocs/index.html`,
   `htdocs/privacy.html` and `htdocs/assets/…` exist. Do **not** upload the repo root, `docs/`,
   `tools/` or `.git/`.
4. Open the site over HTTPS, switch languages, open the privacy page.
5. Fill `submission.json` `site_url`, update `submission/04_Demo.txt`, and re-tag (see §5).

No build step, environment variables, database or server code are required.

## 2. Preview (already live)

A working HTTPS preview is deployed at **https://tsis.systeam.kz** for testing before the final
InfinityFree upload.

- Served by nginx directly from the repo's `src/` directory. Because the nginx `root` is `src/`
  and `.git/` sits one level **above** it, the Git history is not web-reachable; `snippets/deny-sensitive.conf`
  is also included. Verified: `GET /.git/HEAD → 404`.
- TLS via Let's Encrypt (certbot), auto-renewing. HTTP redirects to HTTPS (301).
- This preview is a convenience; the graded production host is InfinityFree.

## 3. Pre-push secret & data scan (T21)

Before pushing to the public repository, the working tree and history were scanned for secrets and
private data (tokens, keys, `.env`, phone/address). Patterns checked: `token`, `secret`, `api[key]`,
`password`, `BEGIN … PRIVATE KEY`, `.env`, `+7`/phone-shaped numbers. Result: **clean** — the repo
contains only the public site, docs, the test harness and evidence. The only email is the public
university address the owner chose to publish.

## 4. HTTPS, security, resilience

- HTTPS everywhere; no `http://` assets (T08); HSTS-friendly redirect.
- No user input / no back end → no injection surface; the only stored value (language) is
  allowlist-validated.
- Resilience: `localStorage` wrapped in `try/catch`; default-language content present without JS.
- Backup/rollback: full history in Git and on GitHub; any release can be restored with
  `git checkout v1.0`.

## 5. Release & versioning

- The launch commit is tagged **`v1.0`**.
- After the InfinityFree upload, set the real `site_url` in `submission.json` and `04_Demo.txt`,
  commit, and move the tag (or cut `v1.0.1`): `git tag -f v1.0 && git push -f origin v1.0`.
