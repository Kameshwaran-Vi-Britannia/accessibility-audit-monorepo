# Accessibility Audit + Monorepo Architecture

Task 2 deliverable: an accessibility baseline audit of one public website
and a setup-ready monorepo skeleton.

## Architecture tree

```
.
├── client/          Frontend (Vite, vanilla JS)
│   ├── index.html
│   └── src/main.js
├── server/          Backend API (Node + Express)
│   └── src/{app.js,index.js}
├── docs/            Audit report, CSV worksheet, screenshots
│   ├── audit-report.md
│   ├── accessibility-audit.csv
│   └── screenshots/
├── tests/           Automated tests (node:test)
├── package.json     npm workspaces root
└── README.md
```

## Boundaries

- **client** only talks to the server through HTTP (`/api/*`). It never imports server code.
- **server** owns data and business logic. It exposes JSON endpoints and knows nothing about the UI.
- **tests** may import `server/src/app.js` directly, which is why the app is exported separately from the code that starts listening.
- **docs** holds non-code deliverables such as the audit.

## Local setup

Requirements: Node.js 18 or newer.

```bash
npm install
npm run dev:server   # http://localhost:3000
npm run dev:client   # http://localhost:5173 (second terminal)
npm test
```

## First vertical slice

**Health check, end to end:** the client calls `GET /api/health`, the server
responds `{ "status": "ok" }`, and the page announces the result in an
`aria-live` region. This proves client, server and tests are wired together
before real features are added.

## Accessibility baseline

See [docs/audit-report.md](docs/audit-report.md) and
[docs/accessibility-audit.csv](docs/accessibility-audit.csv).
The client already includes a skip link, `lang` attribute, landmarks and a live region.
