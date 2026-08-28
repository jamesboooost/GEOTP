from dataclasses import dataclass
from typing import Protocol

from app.schemas import EvidenceSource, ProviderId


@dataclass(frozen=True)
class ProviderAnswer:
    provider: ProviderId
    model: str
    source: EvidenceSource
    text: str
    citations: tuple[str, ...]


class ProviderAdapter(Protocol):
    provider_id: ProviderId

    async def answer(self, prompt: str, model: str) -> ProviderAnswer: ...


class MockProviderAdapter:
    """Deterministic local adapter; production adapters implement the same contract."""

    def __init__(self, provider_id: ProviderId) -> None:
        self.provider_id = provider_id

    async def answer(self, prompt: str, model: str) -> ProviderAnswer:
        return ProviderAnswer(
            provider=self.provider_id,
            model=model,
            source=EvidenceSource.OFFICIAL_API,
            text=f"Mock answer for: {prompt}",
            citations=("https://zhiyu.example.com/methodology",),
        )


PROVIDER_ENDPOINTS = {
    ProviderId.DEEPSEEK: "https://api.deepseek.com/chat/completions",
    ProviderId.DOUBAO: "https://ark.cn-beijing.volces.com/api/v3/responses",
}

