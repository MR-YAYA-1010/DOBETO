from fastapi import FastAPI

app = FastAPI(title="DoBeto API")


@app.get("/health")
def health():
    return {"status": "ok"}
