import ssl
from pathlib import Path

from dotenv import dotenv_values
from sqlalchemy import URL, create_engine

BACKEND_DIR = Path(__file__).resolve().parent.parent
settings = dotenv_values(BACKEND_DIR / ".env")

database_url = URL.create(
    drivername="postgresql+pg8000",
    username=settings["DB_USER"],
    password=settings["DB_PASSWORD"],
    host=settings["DB_HOST"],
    port=int(settings["DB_PORT"]),
    database=settings["DB_NAME"],
)

engine = create_engine(
    database_url,
    pool_pre_ping=True,
    connect_args={
        "ssl_context": ssl.create_default_context(
            cafile=str(BACKEND_DIR / "prod-ca-2021.crt")
        ),
        "timeout": 10,
    },
)