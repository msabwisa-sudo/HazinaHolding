import logging
import math
from typing import Dict, Any

logger = logging.getLogger(__name__)

# Investment round valuations (post-money)
VALUATIONS: Dict[str, float] = {
    "preSeed": 2_500_000,
    "seriesA": 12_500_000,
    "seriesB": 95_000_000,
}

# Exit scenario target valuations
EXIT_SCENARIOS: Dict[str, float] = {
    "conservative": 500_000_000,
    "base": 1_000_000_000,
    "optimistic": 1_500_000_000,
}

# Investment horizon in years
INVESTMENT_HORIZON_YEARS = 5

VALID_ROUNDS = set(VALUATIONS.keys())
VALID_EXITS = set(EXIT_SCENARIOS.keys())

# High-Yield Notes tiers
NOTES_TIERS = [
    {"min": 500_000, "rate": 0.30},
    {"min": 250_000, "rate": 0.25},
    {"min": 100_000, "rate": 0.20},
    {"min": 25_000, "rate": 0.15},
]

VALID_HORIZONS = {2, 3, 4}


def calculate_investment_returns(
    investment_amount: float,
    round_key: str,
    exit_scenario: str,
) -> Dict[str, float]:
    """Calculate equity investment returns."""
    if investment_amount <= 0:
        raise ValueError("Investment amount must be positive")
    if round_key not in VALID_ROUNDS:
        raise ValueError(f"Invalid round: {round_key}. Must be one of {VALID_ROUNDS}")
    if exit_scenario not in VALID_EXITS:
        raise ValueError(f"Invalid exit scenario: {exit_scenario}. Must be one of {VALID_EXITS}")

    valuation = VALUATIONS[round_key]
    exit_value_total = EXIT_SCENARIOS[exit_scenario]

    ownership_pct = (investment_amount / valuation) * 100
    exit_value = (ownership_pct / 100) * exit_value_total
    multiple = exit_value / investment_amount
    irr = (math.pow(multiple, 1 / INVESTMENT_HORIZON_YEARS) - 1) * 100

    return {
        "ownership_pct": round(ownership_pct, 6),
        "exit_value": round(exit_value, 2),
        "multiple": round(multiple, 2),
        "irr": round(irr, 2),
    }


def get_notes_rate(investment_amount: float) -> float:
    """Get the annual interest rate for high-yield notes based on investment amount."""
    for tier in NOTES_TIERS:
        if investment_amount >= tier["min"]:
            return tier["rate"]
    return 0.15  # default minimum tier


def calculate_notes_returns(
    investment_amount: float,
    horizon_years: int,
) -> Dict[str, float]:
    """Calculate high-yield notes returns."""
    if investment_amount < 25_000:
        raise ValueError("Minimum investment for notes is €25,000")
    if horizon_years not in VALID_HORIZONS:
        raise ValueError(f"Invalid horizon: {horizon_years}. Must be one of {VALID_HORIZONS}")

    rate = get_notes_rate(investment_amount)
    annual_interest = investment_amount * rate
    total_interest = annual_interest * horizon_years
    total_return = investment_amount + total_interest

    return {
        "annual_rate": round(rate * 100, 1),
        "annual_interest": round(annual_interest, 2),
        "total_interest": round(total_interest, 2),
        "total_return": round(total_return, 2),
        "horizon_years": horizon_years,
    }