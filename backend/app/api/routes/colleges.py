from typing import Annotated

from fastapi import APIRouter, HTTPException, Query, status

from app.core.config import settings
from app.schemas.college import CollegeSearchResponse
from app.services.collegedata import CollegeDataError, college_data_client

router = APIRouter()


@router.get("/search", response_model=CollegeSearchResponse)
async def search_colleges(
    q: Annotated[
        str,
        Query(min_length=2, max_length=120, description="Institution name, alias, or city"),
    ],
    limit: Annotated[int, Query(ge=1, le=25)] = 10,
) -> CollegeSearchResponse:
    query = q.strip()
    try:
        results, upstream_meta = await college_data_client.search_schools(query, limit)
    except CollegeDataError as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=str(exc),
        ) from exc

    return CollegeSearchResponse(
        query=query,
        count=len(results),
        source="CollegeData.FYI",
        source_url=settings.collegedata_base_url,
        results=results,
        upstream_meta=upstream_meta or None,
    )
