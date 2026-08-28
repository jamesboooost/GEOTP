from datetime import UTC, datetime
from typing import Literal
from uuid import uuid4

from fastapi import FastAPI, Query, status
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.mock_store import ANSWERS, BRANDS, PROMPTS, PROVIDERS, VISIBILITY
from app.schemas import (
    AnswerRead,
    BrandRead,
    ContentGenerateRequest,
    ContentGenerateResponse,
    MonitorRunCreate,
    MonitorRunRead,
    PromptRead,
    ProviderId,
    ProviderRead,
    SiteAuditRead,
    SiteAuditRequest,
    VisibilityRead,
)

settings = get_settings()
app = FastAPI(title=settings.app_name, version="0.1.0", description="Mock-first contract for a transparent GEO monitoring workflow.")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["system"])
async def health() -> dict[str, str]:
    return {"status": "ok", "mode": "mock"}


@app.get(f"{settings.api_prefix}/providers", response_model=list[ProviderRead], tags=["settings"])
async def list_providers() -> list[ProviderRead]:
    return PROVIDERS


@app.get(f"{settings.api_prefix}/brands", response_model=list[BrandRead], tags=["brands"])
async def list_brands() -> list[BrandRead]:
    return BRANDS


@app.get(f"{settings.api_prefix}/prompts", response_model=list[PromptRead], tags=["prompts"])
async def list_prompts(brand_id: str | None = None, status_filter: str | None = Query(default=None, alias="status")) -> list[PromptRead]:
    items = PROMPTS
    if brand_id:
        items = [item for item in items if item.brand_id == brand_id]
    if status_filter:
        items = [item for item in items if item.status == status_filter]
    return items


@app.get(f"{settings.api_prefix}/visibility/summary", response_model=VisibilityRead, tags=["visibility"])
async def get_visibility_summary(brand_id: str, provider: ProviderId | Literal["all"] = "all") -> VisibilityRead:
    return VISIBILITY.model_copy(update={"brand_id": brand_id, "provider": provider})


@app.get(f"{settings.api_prefix}/answers", response_model=list[AnswerRead], tags=["evidence"])
async def list_answers(provider: ProviderId | None = None, mentioned: bool | None = None) -> list[AnswerRead]:
    items = ANSWERS
    if provider:
        items = [item for item in items if item.provider == provider]
    if mentioned is not None:
        items = [item for item in items if item.brand_mentioned is mentioned]
    return items


@app.post(f"{settings.api_prefix}/monitor-runs", response_model=MonitorRunRead, status_code=status.HTTP_202_ACCEPTED, tags=["monitoring"])
async def create_monitor_run(payload: MonitorRunCreate) -> MonitorRunRead:
    return MonitorRunRead(id=f"run-{uuid4().hex[:12]}", status="queued", brand_id=payload.brand_id, prompt_count=len(payload.prompt_ids), provider_count=len(payload.providers), source_mode=payload.source_mode, created_at=datetime.now(UTC))


@app.post(f"{settings.api_prefix}/content/generate", response_model=ContentGenerateResponse, tags=["content"])
async def generate_content(payload: ContentGenerateRequest) -> ContentGenerateResponse:
    return ContentGenerateResponse(id=f"content-{uuid4().hex[:10]}", title="企业 GEO 监测指标完整指南", status="generated", body="这是一篇由固定 Mock 生成的演示文章。正式实现会把提示词、答案证据与引用来源一起提交给已配置模型，并保存完整溯源关系。", evidence_ids=payload.evidence_ids)


@app.post(f"{settings.api_prefix}/site-audits", response_model=SiteAuditRead, status_code=status.HTTP_202_ACCEPTED, tags=["site-audit"])
async def create_site_audit(payload: SiteAuditRequest) -> SiteAuditRead:
    return SiteAuditRead(id=f"audit-{uuid4().hex[:10]}", status="queued", url=payload.url, created_at=datetime.now(UTC))
