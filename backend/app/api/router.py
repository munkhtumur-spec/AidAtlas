from fastapi import APIRouter

from app.api.routes import colleges, health, profiles

api_router = APIRouter()
api_router.include_router(health.router, tags=["system"])
api_router.include_router(colleges.router, prefix="/colleges", tags=["colleges"])
api_router.include_router(profiles.router, prefix="/profiles", tags=["profiles"])
