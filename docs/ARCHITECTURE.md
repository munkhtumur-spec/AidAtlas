# AidAtlas architecture

## Sprint 1

```text
Browser
  │
  ▼
Next.js 16 frontend
  │  REST/JSON
  ▼
FastAPI backend
  ├── Applicant profile service ──► SQLite
  └── College search adapter ─────► CollegeData.FYI friendly API
```

## Design choices

### One public backend boundary

The browser calls AidAtlas rather than every external source directly. This gives the project one place to enforce validation, timeouts, attribution, caching, provenance, and future rate limiting.

### Provider adapters

External data is accessed through dedicated service classes. The first adapter is `CollegeDataClient`. Future adapters should follow the same pattern for College Scorecard, ABET, official scholarship pages, and other permitted sources.

### Source-labelled results

The backend retains the upstream `coverage_status` field and reports the source name and URL. A future school-facts endpoint will retain field-level provenance instead of flattening conflicting facts into one unexplained number.

### SQLite first, PostgreSQL later

SQLAlchemy isolates application code from the local database. SQLite keeps setup easy for development. Production can move to PostgreSQL by changing `DATABASE_URL` and adding migrations without replacing the route or schema layers.

### No AI in the critical path yet

Sprint 1 deliberately establishes reliable data and profile boundaries first. A future agent should call deterministic tools for search, comparison, funding eligibility, and document requirements. It must cite evidence and clearly label uncertainty rather than generate unsupported admissions claims.

## Planned modules

```text
backend/app/
├── api/         # HTTP routes
├── core/        # settings and database lifecycle
├── models/      # SQLAlchemy persistence models
├── schemas/     # Pydantic request/response contracts
└── services/    # external providers and domain logic
```

## Security baseline

- Secrets are loaded from environment variables.
- CORS is restricted to configured origins.
- External requests have strict timeouts and explicit error handling.
- No applicant documents or authentication secrets are stored in Sprint 1.
- Profile endpoints are development foundations and are not multi-user secure until authentication is added.
