from datetime import datetime
from enum import StrEnum
from typing import Annotated, Literal

from pydantic import BaseModel, Field, HttpUrl, model_validator


class ProviderId(StrEnum):
    DEEPSEEK = "deepseek"
    DOUBAO = "doubao"


class EvidenceSource(StrEnum):
    OFFICIAL_API = "official_api"
    EXPERIMENTAL_WEB = "experimental_web"


class ProviderRead(BaseModel):
    id: ProviderId
    name: str
    enabled: bool
    default_model: str
    credential_status: Literal["configured", "missing"]
    daily_limit: int
    used_today: int
    source_mode: EvidenceSource


class BrandRead(BaseModel):
    id: str
    client_id: str
    name: str
    domain: str
    industry: str
    description: str
    status: Literal["active", "paused", "pending"]
    prompt_count: int
    competitor_count: int
    updated_at: datetime


class PromptRead(BaseModel):
    id: str
    brand_id: str
    text: str
    tags: list[str]
    status: Literal["active", "paused", "pending"]
    latest_mention_rate: Annotated[float, Field(ge=0, le=100)]
    created_at: datetime


class CitationRead(BaseModel):
    url: HttpUrl
    domain: str
    title: str
    is_official: bool


class AnswerRead(BaseModel):
    id: str
    run_id: str
    prompt_id: str
    prompt_text: str
    provider: ProviderId
    model: str
    source: EvidenceSource
    answer: str
    citations: list[CitationRead]
    brand_mentioned: bool
    first_position_mentioned: bool
    sentiment: Literal["positive", "neutral", "negative"]
    captured_at: datetime


class MetricRead(BaseModel):
    key: str
    label: str
    value: Annotated[float, Field(ge=0, le=100)]
    previous_value: Annotated[float, Field(ge=0, le=100)]
    weight: Annotated[float, Field(gt=0, le=1)]
    sample_size: int
    explanation: str


class VisibilityRead(BaseModel):
    brand_id: str
    provider: ProviderId | Literal["all"]
    score: Annotated[float, Field(ge=0, le=100)]
    recorded_at: datetime
    metrics: list[MetricRead]

    @model_validator(mode="after")
    def validate_weights(self) -> "VisibilityRead":
        if round(sum(metric.weight for metric in self.metrics), 6) != 1:
            raise ValueError("metric weights must sum to 1")
        return self


class MonitorRunCreate(BaseModel):
    brand_id: str
    prompt_ids: list[str] = Field(min_length=1, max_length=200)
    providers: list[ProviderId] = Field(min_length=1)
    source_mode: EvidenceSource = EvidenceSource.OFFICIAL_API


class MonitorRunRead(BaseModel):
    id: str
    status: Literal["queued", "running", "completed", "failed"]
    brand_id: str
    prompt_count: int
    provider_count: int
    source_mode: EvidenceSource
    created_at: datetime


class ContentGenerateRequest(BaseModel):
    brand_id: str
    prompt_ids: list[str] = Field(min_length=1)
    evidence_ids: list[str]
    style: Literal["general", "professional", "marketing", "qa", "case-study", "guide"]


class ContentGenerateResponse(BaseModel):
    id: str
    title: str
    status: Literal["generated"]
    body: str
    evidence_ids: list[str]


class SiteAuditRequest(BaseModel):
    url: HttpUrl


class SiteAuditRead(BaseModel):
    id: str
    status: Literal["queued"]
    url: HttpUrl
    created_at: datetime

