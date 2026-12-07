"""Creates the FastAPI app and plugs in the routers.

Every route lives under /api: on Vercel the same domain serves the React site
at / and this API at /api, so the front-end calls it without any CORS setup.
"""

from fastapi import APIRouter, FastAPI

from app.routers import health

app = FastAPI(
    title="Portfolio API",
    version="0.1.0",
    docs_url="/api/docs",  # interactive docs
    openapi_url="/api/openapi.json",
    redoc_url=None,
)

api = APIRouter(prefix="/api")
api.include_router(health.router)
# Next milestones add: projects, auth, messages

app.include_router(api)
