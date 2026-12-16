import ssl
from pathlib import Path

from dotenv import dotenv_values
from sqlalchemy import URL, create_engine, text

settings = dotenv_values(Path(__file__).parent / ".env")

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
    connect_args={
        "ssl_context": ssl.create_default_context(
    cafile=str(Path(__file__).parent / "prod-ca-2021.crt")
),
        "timeout": 10,
    },
)

try:
    with engine.connect() as connection:
        result = connection.execute(text("SELECT 1")).scalar_one()
        print(f"Database connected successfully. Test result: {result}")
finally:
    engine.dispose()