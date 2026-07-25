from datetime import datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, model_validator

FundingNeed = Literal["full_ride", "full_tuition", "substantial_aid", "some_aid", "none"]


class ProfileBase(BaseModel):
    name: str | None = Field(default=None, max_length=120)
    country: str = Field(min_length=2, max_length=120)
    gpa: float | None = Field(default=None, ge=0, le=100)
    gpa_scale: float = Field(default=4.0, gt=0, le=100)
    sat: int | None = Field(default=None, ge=400, le=1600)
    ielts: float | None = Field(default=None, ge=0, le=9)
    intended_major: str = Field(min_length=2, max_length=160)
    funding_need: FundingNeed = "full_ride"

    @model_validator(mode="after")
    def validate_gpa(self) -> "ProfileBase":
        if self.gpa is not None and self.gpa > self.gpa_scale:
            raise ValueError("gpa cannot exceed gpa_scale")
        return self


class ProfileCreate(ProfileBase):
    pass


class ProfileUpdate(BaseModel):
    name: str | None = Field(default=None, max_length=120)
    country: str | None = Field(default=None, min_length=2, max_length=120)
    gpa: float | None = Field(default=None, ge=0, le=100)
    gpa_scale: float | None = Field(default=None, gt=0, le=100)
    sat: int | None = Field(default=None, ge=400, le=1600)
    ielts: float | None = Field(default=None, ge=0, le=9)
    intended_major: str | None = Field(default=None, min_length=2, max_length=160)
    funding_need: FundingNeed | None = None


class ProfileRead(ProfileBase):
    model_config = ConfigDict(from_attributes=True)

    id: str
    created_at: datetime
    updated_at: datetime
