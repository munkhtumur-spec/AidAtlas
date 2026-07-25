def test_create_and_read_profile(client):
    payload = {
        "name": "Test Applicant",
        "country": "Mongolia",
        "gpa": 4.0,
        "gpa_scale": 4.0,
        "sat": 1550,
        "ielts": 8.0,
        "intended_major": "Civil Engineering",
        "funding_need": "full_ride",
    }

    create_response = client.post("/api/v1/profiles", json=payload)
    assert create_response.status_code == 201
    created = create_response.json()
    assert created["country"] == "Mongolia"
    assert created["sat"] == 1550

    read_response = client.get(f"/api/v1/profiles/{created['id']}")
    assert read_response.status_code == 200
    assert read_response.json()["intended_major"] == "Civil Engineering"


def test_rejects_gpa_above_scale(client):
    response = client.post(
        "/api/v1/profiles",
        json={
            "country": "Mongolia",
            "gpa": 4.5,
            "gpa_scale": 4.0,
            "intended_major": "Civil Engineering",
        },
    )

    assert response.status_code == 422
