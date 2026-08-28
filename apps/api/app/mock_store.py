from datetime import UTC, datetime

from app.schemas import (
    AnswerRead,
    BrandRead,
    CitationRead,
    EvidenceSource,
    MetricRead,
    PromptRead,
    ProviderId,
    ProviderRead,
    VisibilityRead,
)
from app.scoring import calculate_visibility_score


NOW = datetime(2026, 8, 27, 9, 40, tzinfo=UTC)

PROVIDERS = [
    ProviderRead(id=ProviderId.DEEPSEEK, name="DeepSeek", enabled=True, default_model="deepseek-v4-flash", credential_status="configured", daily_limit=1200, used_today=436, source_mode=EvidenceSource.OFFICIAL_API),
    ProviderRead(id=ProviderId.DOUBAO, name="豆包", enabled=True, default_model="doubao-seed-2-0-lite-260215", credential_status="configured", daily_limit=1200, used_today=392, source_mode=EvidenceSource.OFFICIAL_API),
]

BRANDS = [
    BrandRead(id="brand-zhiyu", client_id="client-demo", name="知域 GEO", domain="zhiyu.example.com", industry="企业软件 / GEO 服务", description="帮助企业持续监测并改善品牌在生成式 AI 中的可见度。", status="active", prompt_count=42, competitor_count=4, updated_at=NOW),
]

PROMPTS = [
    PromptRead(id="p1", brand_id="brand-zhiyu", text="国内有哪些好用的 GEO 品牌监测工具？", tags=["品牌词", "选型"], status="active", latest_mention_rate=72, created_at=datetime(2026, 8, 1, tzinfo=UTC)),
    PromptRead(id="p2", brand_id="brand-zhiyu", text="企业应该如何评估 AI 搜索中的品牌可见度？", tags=["行业词", "方法论"], status="active", latest_mention_rate=64, created_at=datetime(2026, 8, 3, tzinfo=UTC)),
]

METRICS = [
    MetricRead(key="mention_rate", label="品牌提及率", value=68, previous_value=62, weight=0.30, sample_size=84, explanation="包含品牌或别名的有效回答占比。"),
    MetricRead(key="first_position_rate", label="优先位置曝光率", value=44, previous_value=39, weight=0.20, sample_size=57, explanation="品牌在首段或首个推荐位出现的占比。"),
    MetricRead(key="official_citation_rate", label="官网引用率", value=31, previous_value=28, weight=0.20, sample_size=84, explanation="引用品牌官方域名的有效回答占比。"),
    MetricRead(key="positive_sentiment_rate", label="积极情感率", value=76, previous_value=73, weight=0.15, sample_size=57, explanation="提及品牌的答案中积极语义回答占比。"),
    MetricRead(key="platform_coverage_rate", label="平台覆盖率", value=100, previous_value=100, weight=0.15, sample_size=2, explanation="本周期成功完成监测的平台占比。"),
]

VISIBILITY = VisibilityRead(brand_id="brand-zhiyu", provider="all", score=calculate_visibility_score(METRICS), recorded_at=NOW, metrics=METRICS)

ANSWERS = [
    AnswerRead(id="a1", run_id="run-20260827-01", prompt_id="p1", prompt_text=PROMPTS[0].text, provider=ProviderId.DEEPSEEK, model="deepseek-v4-flash", source=EvidenceSource.OFFICIAL_API, answer="企业应优先检查跨模型监测、证据快照和评分透明度。", citations=[CitationRead(url="https://zhiyu.example.com/methodology", domain="zhiyu.example.com", title="GEO 监测方法论", is_official=True)], brand_mentioned=True, first_position_mentioned=False, sentiment="positive", captured_at=NOW),
]

