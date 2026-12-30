# Architecture

```mermaid
flowchart LR
 Browser -->|8080| nginx --> React
 nginx -->|/api| API[Node API :3001] --> File[(users and project files)]
 React --> Store[Zustand store] --> Plan[SVG plan] & Scene[Three.js scene]
```

- One project object holds walls, openings and furniture by floor, with undo history.
- `src/utils/geometry.js` holds snapping, checks and quantities as pure functions.
- `scripts/models.mjs` generates the GLB furniture models before dev and build.
- API: `GET /api/health`, `GET|PUT /api/project`. See access control below.
- Limits: right-angle walls, two floors, simple models and roof, file storage instead of PostgreSQL.
- Customer, quote and order data live in `project.biz`. Service points are catalogue items with a `layer`.
- Models are Draco-compressed at build time; the decoder is served locally.

## Access control
`POST /api/login` takes a 6-digit code and returns an 8-hour token. `/api/users` manages users. `/api/project?customer=id` is one file per customer; customers only reach their own and never see orders. Codes are stored hashed. Five tries per address per 15 minutes. Six digits suit a demo, not public hosting.
- Estimate percentages, rates and site records live in `project.biz`; staff only. `components/Extras.jsx` holds shortcuts and records.
