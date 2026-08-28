from app.schemas import MetricRead


def calculate_visibility_score(metrics: list[MetricRead]) -> float:
    """Return a reproducible weighted score from normalized 0–100 metrics."""
    if not metrics:
        return 0
    total_weight = sum(metric.weight for metric in metrics)
    if round(total_weight, 6) != 1:
        raise ValueError("metric weights must sum to 1")
    return round(sum(metric.value * metric.weight for metric in metrics), 2)

