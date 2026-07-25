from typing import Any

from pydantic import BaseModel, ConfigDict, Field


class CollegeSearchItem(BaseModel):
    model_config = ConfigDict(extra="allow")

    school_id: str
    school_name: str
    city: str | None = None
    state: str | None = None
    coverage_status: str | None = None


class CollegeSearchResponse(BaseModel):
    query: str
    count: int = Field(ge=0)
    source: str
    source_url: str
    results: list[CollegeSearchItem]
    upstream_meta: dict[str, Any] | None = None
