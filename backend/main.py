# main.py - FastAPI app entry point
# WHY FastAPI: automatic docs at /docs, type validation via Pydantic, fast to write

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router

app = FastAPI(title="UPI Transaction Dashboard API")

# CORS: allow React dev server (port 5173) to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount all routes
app.include_router(router)


@app.get("/")
def health_check():
    return {"status": "UPI Dashboard API is running"}
