from app.api.routes import colleges
from app.schemas.college import CollegeSearchItem


def test_search_colleges(client, monkeypatch):
    async def fake_search(query: str, limit: int):
        assert query == "MIT"
        assert limit == 5
        return (
            [
                CollegeSearchItem(
                    school_id="mit",
                    school_name="Massachusetts Institute of Technology",
                    city="Cambridge",
                    state="MA",
                    coverage_status="CDS available",
                )
            ],
            {"provider_test": True},
        )

    monkeypatch.setattr(colleges.college_data_client, "search_schools", fake_search)

    response = client.get("/api/v1/colleges/search", params={"q": "MIT", "limit": 5})

    assert response.status_code == 200
    payload = response.json()
    assert payload["count"] == 1
    assert payload["results"][0]["school_id"] == "mit"
    assert payload["source"] == "CollegeData.FYI"
