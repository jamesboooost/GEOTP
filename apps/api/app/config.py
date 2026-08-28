from functools import lru_cache

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "知域 GEO API"
    environment: str = "development"
    api_prefix: str = "/api/v1"
    cors_origins: list[str] = ["http://localhost:3000"]
    deepseek_api_key: str | None = None
    doubao_api_key: str | None = None
    deepseek_base_url: str = "https://api.deepseek.com"
    doubao_base_url: str = "https://ark.cn-beijing.volces.com/api/v3"
    max_daily_provider_calls: int = 2400
    monthly_budget_cny: float = 1200

    model_config = SettingsConfigDict(
        env_file=".env",
        env_prefix="ZHIYU_",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

