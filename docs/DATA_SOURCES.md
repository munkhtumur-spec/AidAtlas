# Data sources and evidence policy

## Current live source

### CollegeData.FYI

AidAtlas uses the no-auth “friendly API” for institution search.

- Base URL: `https://www.collegedata.fyi`
- Endpoint: `/api/schools/search`
- Data returned in Sprint 1: school ID, school name, city, state, and CDS coverage status
- Upstream licence: MIT
- Upstream layers: school-published Common Data Sets, NCES/IPEDS, and College Scorecard
- Integration behaviour: AidAtlas sends `X-CollegeData-Client` and version headers

The provider is useful because it keeps school-published and federal information source-labelled. AidAtlas should consume public endpoints instead of copying the entire extraction pipeline.

## Planned sources

### College Scorecard

Use for federal outcomes, net price, debt, completion, and earnings. Store API variable names, data year, and retrieval date.

### IPEDS

Use as the federal institutional baseline for identity, enrolment, admissions, costs, and awards. Keep provisional/final release status visible.

### ABET

Use the official accredited-programme search to verify programme-level accreditation. Institution-level accreditation must not be substituted for programme-level ABET status.

### Common Data Set

Use school-published documents or a source-preserving public extract for admissions and aid fields unavailable in federal sources. Retain school year, document URL, field identifier, extraction method, and quality flags.

### Official university pages

Use official admissions and financial-aid pages for international eligibility, scholarship amounts, deadlines, renewal terms, and full-need policies. Every policy record must carry `last_verified_at` and evidence text.

## Non-negotiable rules

1. Do not merge data from different years without displaying the years.
2. Do not label a scholarship “full ride” unless official evidence covers full cost of attendance or explicitly uses that term.
3. Do not equate “meets full demonstrated need” with need-blind admission.
4. Do not present a calculated admissions fit score as a probability of admission.
5. Prefer `unknown` over unsupported inference.
6. Keep source URLs and verification dates with each material funding claim.
