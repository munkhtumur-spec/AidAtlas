# Contributing to AidAtlas

Thank you for helping build more transparent college-access tools for international students.

## Development workflow

1. Create a branch from `main`.
2. Keep each pull request focused on one feature or correction.
3. Add tests for backend logic and run the frontend build.
4. Document every new external data source, including its owner, URL, update cadence, licence, and retrieval date.
5. Never commit API keys, `.env` files, student documents, or private applicant information.

## Local checks

Backend:

```bash
cd backend
ruff check .
ruff format --check .
pytest
```

Frontend:

```bash
cd frontend
npm run lint
npm run typecheck
npm run build
```

## Data contributions

A scholarship or financial-aid fact must include:

- the institution or programme name;
- the policy or award name;
- whether international students are eligible;
- the award amount or coverage description;
- the application deadline or cycle;
- the official source URL;
- the date last verified;
- a short evidence note.

Do not infer “full ride” from a large award amount. Full tuition, full cost of attendance, and need-based full demonstrated need are different categories and must remain separate.
