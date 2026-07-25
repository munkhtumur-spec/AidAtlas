from typing import Any

import httpx

from app.core.config import settings
from app.schemas.college import CollegeSearchItem


class CollegeDataError(RuntimeError):
    """Raised when the upstream college-data provider cannot serve a request."""


class CollegeDataClient:
    client_name = "aidatlas"

    async def search_schools(
        self, query: str, limit: int
    ) -> tuple[list[CollegeSearchItem], dict[str, Any]]:
        url = f"{settings.collegedata_base_url.rstrip('/')}/api/schools/search"
        params = {
            "q": query,
            "limit": limit,
            "cd_client": self.client_name,
            "cd_client_version": settings.app_version,
            "cd_tool": "college_search",
        }
        headers = {
            "Accept": "application/json",
            "X-CollegeData-Client": self.client_name,
            "X-CollegeData-Client-Version": settings.app_version,
        }

        try:
            async with httpx.AsyncClient(
                timeout=settings.external_request_timeout_seconds,
                follow_redirects=True,
            ) as client:
                response = await client.get(url, params=params, headers=headers)
                response.raise_for_status()
        except (httpx.TimeoutException, httpx.NetworkError) as exc:
            raise CollegeDataError("College data provider is temporarily unreachable") from exc
        except httpx.HTTPStatusError as exc:
            raise CollegeDataError(
                f"College data provider returned HTTP {exc.response.status_code}"
            ) from exc

        try:
            payload = response.json()
        except ValueError as exc:
            raise CollegeDataError("College data provider returned invalid JSON") from exc

        raw_results = payload.get("results", []) if isinstance(payload, dict) else []
        results: list[CollegeSearchItem] = []
        for item in raw_results:
            if not isinstance(item, dict):
                continue
            school_id = item.get("school_id")
            school_name = item.get("school_name")
            if not school_id or not school_name:
                continue
            results.append(CollegeSearchItem.model_validate(item))

        meta = (
            {key: value for key, value in payload.items() if key != "results"}
            if isinstance(payload, dict)
            else {}
        )
        return results[:limit], meta


college_data_client = CollegeDataClient()
