from typing import Literal

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "GEA API"
    api_prefix: str = "/api/v1"
    database_url: str = "sqlite:///./gea.db"
    cors_origins: str = (
        "http://localhost:5173,http://127.0.0.1:5173,http://localhost:4173"
    )
    session_cookie: str = "gea_sesion"
    session_hours: int = 8
    session_idle_minutes: int = 120
    secure_cookies: bool = False
    session_samesite: Literal["lax", "strict", "none"] = "lax"
    seed_demo: bool = True

    model_config = SettingsConfigDict(
        env_file=".env",
        env_prefix="GEA_",
        extra="ignore",
    )

    @field_validator("database_url")
    @classmethod
    def normalizar_database_url(cls, url: str) -> str:
        """Render entrega la URL como postgres:// y SQLAlchemy espera el driver."""
        if url.startswith("postgres://"):
            return url.replace("postgres://", "postgresql+psycopg://", 1)
        if url.startswith("postgresql://"):
            return url.replace("postgresql://", "postgresql+psycopg://", 1)
        return url

    @property
    def origins(self) -> list[str]:
        return [origen.strip() for origen in self.cors_origins.split(",") if origen.strip()]


settings = Settings()
