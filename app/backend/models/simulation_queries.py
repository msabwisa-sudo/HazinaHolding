from core.database import Base
from sqlalchemy import Column, DateTime, Float, Integer, String


class Simulation_queries(Base):
    __tablename__ = "simulation_queries"
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, autoincrement=True, nullable=False)
    investment_amount = Column(Float, nullable=False)
    round = Column(String, nullable=False)
    exit_scenario = Column(String, nullable=False)
    ownership_pct = Column(Float, nullable=False)
    exit_value = Column(Float, nullable=False)
    multiple = Column(Float, nullable=False)
    irr = Column(Float, nullable=False)
    ip_address = Column(String, nullable=True)
    user_agent = Column(String, nullable=True)
    language = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), nullable=True)