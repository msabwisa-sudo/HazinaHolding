import logging
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, Request
from pydantic import BaseModel, Field
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.investment_calculator import (
    calculate_investment_returns,
    calculate_notes_returns,
)
from services.simulation_queries import Simulation_queriesService

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/investment", tags=["investment"])


# ---------- Equity Schemas ----------
class SimulateRequest(BaseModel):
    investment_amount: float = Field(..., gt=0)
    round: str
    exit_scenario: str
    language: Optional[str] = None


class SimulateResponse(BaseModel):
    investment_amount: float
    round: str
    exit_scenario: str
    ownership_pct: float
    exit_value: float
    multiple: float
    irr: float


# ---------- Notes Schemas ----------
class NotesSimulateRequest(BaseModel):
    investment_amount: float = Field(..., ge=25000)
    horizon_years: int = Field(..., ge=2, le=4)
    language: Optional[str] = None


class NotesSimulateResponse(BaseModel):
    investment_amount: float
    annual_rate: float
    annual_interest: float
    total_interest: float
    total_return: float
    horizon_years: int


# ---------- Analytics ----------
class AnalyticsSummary(BaseModel):
    total_simulations: int
    avg_investment_amount: float
    most_popular_round: Optional[str] = None
    most_popular_exit: Optional[str] = None
    total_unique_ips: int


# ---------- Routes ----------
@router.post("/simulate", response_model=SimulateResponse)
async def simulate_investment(
    data: SimulateRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Calculate equity investment returns and log the query."""
    try:
        result = calculate_investment_returns(
            investment_amount=data.investment_amount,
            round_key=data.round,
            exit_scenario=data.exit_scenario,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    ip_address = request.headers.get("x-forwarded-for", request.client.host if request.client else "unknown")
    user_agent = request.headers.get("user-agent", "unknown")

    try:
        service = Simulation_queriesService(db)
        await service.create({
            "investment_amount": data.investment_amount,
            "round": data.round,
            "exit_scenario": data.exit_scenario,
            "ownership_pct": result["ownership_pct"],
            "exit_value": result["exit_value"],
            "multiple": result["multiple"],
            "irr": result["irr"],
            "ip_address": ip_address[:255] if ip_address else None,
            "user_agent": user_agent[:500] if user_agent else None,
            "language": data.language[:10] if data.language else None,
            "created_at": datetime.now(),
        })
    except Exception as e:
        logger.error(f"Failed to log simulation query: {e}", exc_info=True)

    return SimulateResponse(
        investment_amount=data.investment_amount,
        round=data.round,
        exit_scenario=data.exit_scenario,
        **result,
    )


@router.post("/simulate-notes", response_model=NotesSimulateResponse)
async def simulate_notes(
    data: NotesSimulateRequest,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    """Calculate high-yield notes returns and log the query."""
    try:
        result = calculate_notes_returns(
            investment_amount=data.investment_amount,
            horizon_years=data.horizon_years,
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    ip_address = request.headers.get("x-forwarded-for", request.client.host if request.client else "unknown")
    user_agent = request.headers.get("user-agent", "unknown")

    try:
        service = Simulation_queriesService(db)
        await service.create({
            "investment_amount": data.investment_amount,
            "round": "notes",
            "exit_scenario": f"{data.horizon_years}yr",
            "ownership_pct": result["annual_rate"],
            "exit_value": result["total_return"],
            "multiple": result["total_interest"] / data.investment_amount if data.investment_amount > 0 else 0,
            "irr": result["annual_rate"],
            "ip_address": ip_address[:255] if ip_address else None,
            "user_agent": user_agent[:500] if user_agent else None,
            "language": data.language[:10] if data.language else None,
            "created_at": datetime.now(),
        })
    except Exception as e:
        logger.error(f"Failed to log notes simulation: {e}", exc_info=True)

    return NotesSimulateResponse(
        investment_amount=data.investment_amount,
        **result,
    )


@router.get("/analytics", response_model=AnalyticsSummary)
async def get_simulation_analytics(
    db: AsyncSession = Depends(get_db),
):
    """Get summary analytics of all simulation queries."""
    from sqlalchemy import select, func, distinct
    from models.simulation_queries import Simulation_queries

    try:
        total_result = await db.execute(select(func.count(Simulation_queries.id)))
        total = total_result.scalar() or 0

        if total == 0:
            return AnalyticsSummary(
                total_simulations=0, avg_investment_amount=0,
                most_popular_round=None, most_popular_exit=None, total_unique_ips=0,
            )

        avg_result = await db.execute(select(func.avg(Simulation_queries.investment_amount)))
        avg_amount = avg_result.scalar() or 0

        round_result = await db.execute(
            select(Simulation_queries.round, func.count(Simulation_queries.id).label("cnt"))
            .group_by(Simulation_queries.round)
            .order_by(func.count(Simulation_queries.id).desc())
            .limit(1)
        )
        round_row = round_result.first()
        most_popular_round = round_row[0] if round_row else None

        exit_result = await db.execute(
            select(Simulation_queries.exit_scenario, func.count(Simulation_queries.id).label("cnt"))
            .group_by(Simulation_queries.exit_scenario)
            .order_by(func.count(Simulation_queries.id).desc())
            .limit(1)
        )
        exit_row = exit_result.first()
        most_popular_exit = exit_row[0] if exit_row else None

        ip_result = await db.execute(
            select(func.count(distinct(Simulation_queries.ip_address)))
        )
        unique_ips = ip_result.scalar() or 0

        return AnalyticsSummary(
            total_simulations=total,
            avg_investment_amount=round(float(avg_amount), 2),
            most_popular_round=most_popular_round,
            most_popular_exit=most_popular_exit,
            total_unique_ips=unique_ips,
        )
    except Exception as e:
        logger.error(f"Error fetching analytics: {e}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Failed to fetch analytics: {str(e)}")