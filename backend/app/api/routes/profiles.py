from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.profile import ApplicantProfile
from app.schemas.profile import ProfileCreate, ProfileRead, ProfileUpdate

router = APIRouter()
DbSession = Annotated[Session, Depends(get_db)]


@router.post("", response_model=ProfileRead, status_code=status.HTTP_201_CREATED)
def create_profile(payload: ProfileCreate, db: DbSession) -> ApplicantProfile:
    profile = ApplicantProfile(**payload.model_dump())
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile


@router.get("/{profile_id}", response_model=ProfileRead)
def get_profile(profile_id: str, db: DbSession) -> ApplicantProfile:
    profile = db.get(ApplicantProfile, profile_id)
    if profile is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")
    return profile


@router.patch("/{profile_id}", response_model=ProfileRead)
def update_profile(
    profile_id: str,
    payload: ProfileUpdate,
    db: DbSession,
) -> ApplicantProfile:
    profile = db.get(ApplicantProfile, profile_id)
    if profile is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Profile not found")

    updates = payload.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(profile, field, value)

    if profile.gpa is not None and profile.gpa > profile.gpa_scale:
        raise HTTPException(
            status_code=status.HTTP_422_UNPROCESSABLE_ENTITY,
            detail="gpa cannot exceed gpa_scale",
        )

    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile
