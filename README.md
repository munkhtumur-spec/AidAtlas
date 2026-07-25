# AidAtlas

AidAtlas is an open-source admissions intelligence platform for international students who need substantial financial aid. It is being built to answer four practical questions:

1. Can I get in?
2. Can I afford it?
3. Is it worth attending?
4. What should I do next?

## Sprint 1 status

The first vertical slice is complete:

- A polished Next.js dashboard and college search interface
- A FastAPI backend with versioned routes and OpenAPI documentation
- Live, source-labelled U.S. college search through the public CollegeData.FYI API
- A SQLite-backed applicant profile API
- Health and readiness checks
- Docker development configuration
- Automated frontend and backend CI
- Architecture, source, privacy, and contribution documentation

## Technology baseline — verified July 2026

| Layer | Technology |
| --- | --- |
| Frontend | Next.js 16.2.11, React 19.2.8, TypeScript, Tailwind CSS 4.3.3 |
| Backend | Python 3.14, FastAPI 0.140.0, Pydantic 2, SQLAlchemy 2.0 |
| Database | SQLite locally; PostgreSQL-ready architecture |
| External college data | CollegeData.FYI friendly API |
| CI | GitHub Actions using Node 24 LTS and Python 3.14 |

Next.js 16.2.11 is intentionally pinned because it is the July 2026 Active LTS security release. Dependency updates are tracked by Dependabot.

## Project structure

```text
AidAtlas/
├── frontend/               # Next.js user interface
├── backend/                # FastAPI application and database
├── docs/                   # Architecture and data-source decisions
├── .github/workflows/      # Continuous integration
├── docker-compose.yml      # Local full-stack startup
└── README.md
```

## Run locally

### Prerequisites

- Node.js 24 LTS
- Python 3.12–3.14 (3.14 recommended)
- Git

### 1. Clone the repository

```bash
git clone https://github.com/munkhtumur-spec/AidAtlas.git
cd AidAtlas
```

### 2. Start the backend

Windows PowerShell:

```powershell
cd backend
py -3.14 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements-dev.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload
```

macOS/Linux:

```bash
cd backend
python3.14 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements-dev.txt
cp .env.example .env
uvicorn app.main:app --reload
```

The API is available at `http://localhost:8000`. Interactive documentation is at `http://localhost:8000/docs`.

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Copy the environment file:

```powershell
Copy-Item .env.example .env.local
```

or:

```bash
cp .env.example .env.local
```

Then run:

```bash
npm run dev
```

Open `http://localhost:3000`.

### Docker option

```bash
docker compose up --build
```

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/v1/health` | Liveness information |
| GET | `/api/v1/ready` | Database readiness check |
| GET | `/api/v1/colleges/search?q=mit` | Search U.S. institutions |
| POST | `/api/v1/profiles` | Create an applicant profile |
| GET | `/api/v1/profiles/{profile_id}` | Read a profile |
| PATCH | `/api/v1/profiles/{profile_id}` | Update a profile |

## Data integrity principles

AidAtlas does not silently blend values from different sources. Search results currently come from CollegeData.FYI, whose public layer preserves source and coverage information from school-published Common Data Sets, IPEDS, and College Scorecard. Funding policies and scholarships will later require separate, dated evidence from official university pages.

Read [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md) before adding data.

## Attribution

College search data is provided by [CollegeData.FYI](https://www.collegedata.fyi), an MIT-licensed open college-data project. AidAtlas self-identifies its API requests in accordance with that project's integration guidance.

The architectural ideas were also informed by these open-source projects:

- `bolewood/collegedata-fyi` — source-labelled U.S. college data
- `dwisha-01/Scholarship-Discovery-Agent` — FastAPI/React separation and profile-driven scholarship matching
- `monish18106/EVA-An-AI-Agent-for-Engineering-College-Admission-Guidance` — coordinator/tool design for future AI workflows

No India-specific scholarship or TNEA admissions data is included in AidAtlas.

## Important disclaimer

AidAtlas is an advisory and research tool, not an admissions guarantee. Users must verify deadlines, eligibility requirements, accreditation, costs, and financial-aid policies on official university websites before applying.

## Licence

MIT
