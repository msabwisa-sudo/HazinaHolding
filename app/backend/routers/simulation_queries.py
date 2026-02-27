import json
import logging
from typing import List, Optional

from datetime import datetime, date

from fastapi import APIRouter, Body, Depends, HTTPException, Query
from pydantic import BaseModel
from sqlalchemy.ext.asyncio import AsyncSession

from core.database import get_db
from services.simulation_queries import Simulation_queriesService

# Set up logging
logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/v1/entities/simulation_queries", tags=["simulation_queries"])


# ---------- Pydantic Schemas ----------
class Simulation_queriesData(BaseModel):
    """Entity data schema (for create/update)"""
    investment_amount: float
    round: str
    exit_scenario: str
    ownership_pct: float
    exit_value: float
    multiple: float
    irr: float
    ip_address: str = None
    user_agent: str = None
    language: str = None
    created_at: Optional[datetime] = None


class Simulation_queriesUpdateData(BaseModel):
    """Update entity data (partial updates allowed)"""
    investment_amount: Optional[float] = None
    round: Optional[str] = None
    exit_scenario: Optional[str] = None
    ownership_pct: Optional[float] = None
    exit_value: Optional[float] = None
    multiple: Optional[float] = None
    irr: Optional[float] = None
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    language: Optional[str] = None
    created_at: Optional[datetime] = None


class Simulation_queriesResponse(BaseModel):
    """Entity response schema"""
    id: int
    investment_amount: float
    round: str
    exit_scenario: str
    ownership_pct: float
    exit_value: float
    multiple: float
    irr: float
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    language: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True


class Simulation_queriesListResponse(BaseModel):
    """List response schema"""
    items: List[Simulation_queriesResponse]
    total: int
    skip: int
    limit: int


class Simulation_queriesBatchCreateRequest(BaseModel):
    """Batch create request"""
    items: List[Simulation_queriesData]


class Simulation_queriesBatchUpdateItem(BaseModel):
    """Batch update item"""
    id: int
    updates: Simulation_queriesUpdateData


class Simulation_queriesBatchUpdateRequest(BaseModel):
    """Batch update request"""
    items: List[Simulation_queriesBatchUpdateItem]


class Simulation_queriesBatchDeleteRequest(BaseModel):
    """Batch delete request"""
    ids: List[int]


# ---------- Routes ----------
@router.get("", response_model=Simulation_queriesListResponse)
async def query_simulation_queriess(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Query simulation_queriess with filtering, sorting, and pagination"""
    logger.debug(f"Querying simulation_queriess: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")
    
    service = Simulation_queriesService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")
        
        result = await service.get_list(
            skip=skip, 
            limit=limit,
            query_dict=query_dict,
            sort=sort,
        )
        logger.debug(f"Found {result['total']} simulation_queriess")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying simulation_queriess: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/all", response_model=Simulation_queriesListResponse)
async def query_simulation_queriess_all(
    query: str = Query(None, description="Query conditions (JSON string)"),
    sort: str = Query(None, description="Sort field (prefix with '-' for descending)"),
    skip: int = Query(0, ge=0, description="Number of records to skip"),
    limit: int = Query(20, ge=1, le=2000, description="Max number of records to return"),
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    # Query simulation_queriess with filtering, sorting, and pagination without user limitation
    logger.debug(f"Querying simulation_queriess: query={query}, sort={sort}, skip={skip}, limit={limit}, fields={fields}")

    service = Simulation_queriesService(db)
    try:
        # Parse query JSON if provided
        query_dict = None
        if query:
            try:
                query_dict = json.loads(query)
            except json.JSONDecodeError:
                raise HTTPException(status_code=400, detail="Invalid query JSON format")

        result = await service.get_list(
            skip=skip,
            limit=limit,
            query_dict=query_dict,
            sort=sort
        )
        logger.debug(f"Found {result['total']} simulation_queriess")
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error querying simulation_queriess: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.get("/{id}", response_model=Simulation_queriesResponse)
async def get_simulation_queries(
    id: int,
    fields: str = Query(None, description="Comma-separated list of fields to return"),
    db: AsyncSession = Depends(get_db),
):
    """Get a single simulation_queries by ID"""
    logger.debug(f"Fetching simulation_queries with id: {id}, fields={fields}")
    
    service = Simulation_queriesService(db)
    try:
        result = await service.get_by_id(id)
        if not result:
            logger.warning(f"Simulation_queries with id {id} not found")
            raise HTTPException(status_code=404, detail="Simulation_queries not found")
        
        return result
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error fetching simulation_queries {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("", response_model=Simulation_queriesResponse, status_code=201)
async def create_simulation_queries(
    data: Simulation_queriesData,
    db: AsyncSession = Depends(get_db),
):
    """Create a new simulation_queries"""
    logger.debug(f"Creating new simulation_queries with data: {data}")
    
    service = Simulation_queriesService(db)
    try:
        result = await service.create(data.model_dump())
        if not result:
            raise HTTPException(status_code=400, detail="Failed to create simulation_queries")
        
        logger.info(f"Simulation_queries created successfully with id: {result.id}")
        return result
    except ValueError as e:
        logger.error(f"Validation error creating simulation_queries: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error creating simulation_queries: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.post("/batch", response_model=List[Simulation_queriesResponse], status_code=201)
async def create_simulation_queriess_batch(
    request: Simulation_queriesBatchCreateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Create multiple simulation_queriess in a single request"""
    logger.debug(f"Batch creating {len(request.items)} simulation_queriess")
    
    service = Simulation_queriesService(db)
    results = []
    
    try:
        for item_data in request.items:
            result = await service.create(item_data.model_dump())
            if result:
                results.append(result)
        
        logger.info(f"Batch created {len(results)} simulation_queriess successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch create: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch create failed: {str(e)}")


@router.put("/batch", response_model=List[Simulation_queriesResponse])
async def update_simulation_queriess_batch(
    request: Simulation_queriesBatchUpdateRequest,
    db: AsyncSession = Depends(get_db),
):
    """Update multiple simulation_queriess in a single request"""
    logger.debug(f"Batch updating {len(request.items)} simulation_queriess")
    
    service = Simulation_queriesService(db)
    results = []
    
    try:
        for item in request.items:
            # Only include non-None values for partial updates
            update_dict = {k: v for k, v in item.updates.model_dump().items() if v is not None}
            result = await service.update(item.id, update_dict)
            if result:
                results.append(result)
        
        logger.info(f"Batch updated {len(results)} simulation_queriess successfully")
        return results
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch update: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch update failed: {str(e)}")


@router.put("/{id}", response_model=Simulation_queriesResponse)
async def update_simulation_queries(
    id: int,
    data: Simulation_queriesUpdateData,
    db: AsyncSession = Depends(get_db),
):
    """Update an existing simulation_queries"""
    logger.debug(f"Updating simulation_queries {id} with data: {data}")

    service = Simulation_queriesService(db)
    try:
        # Only include non-None values for partial updates
        update_dict = {k: v for k, v in data.model_dump().items() if v is not None}
        result = await service.update(id, update_dict)
        if not result:
            logger.warning(f"Simulation_queries with id {id} not found for update")
            raise HTTPException(status_code=404, detail="Simulation_queries not found")
        
        logger.info(f"Simulation_queries {id} updated successfully")
        return result
    except HTTPException:
        raise
    except ValueError as e:
        logger.error(f"Validation error updating simulation_queries {id}: {str(e)}")
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        logger.error(f"Error updating simulation_queries {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")


@router.delete("/batch")
async def delete_simulation_queriess_batch(
    request: Simulation_queriesBatchDeleteRequest,
    db: AsyncSession = Depends(get_db),
):
    """Delete multiple simulation_queriess by their IDs"""
    logger.debug(f"Batch deleting {len(request.ids)} simulation_queriess")
    
    service = Simulation_queriesService(db)
    deleted_count = 0
    
    try:
        for item_id in request.ids:
            success = await service.delete(item_id)
            if success:
                deleted_count += 1
        
        logger.info(f"Batch deleted {deleted_count} simulation_queriess successfully")
        return {"message": f"Successfully deleted {deleted_count} simulation_queriess", "deleted_count": deleted_count}
    except Exception as e:
        await db.rollback()
        logger.error(f"Error in batch delete: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Batch delete failed: {str(e)}")


@router.delete("/{id}")
async def delete_simulation_queries(
    id: int,
    db: AsyncSession = Depends(get_db),
):
    """Delete a single simulation_queries by ID"""
    logger.debug(f"Deleting simulation_queries with id: {id}")
    
    service = Simulation_queriesService(db)
    try:
        success = await service.delete(id)
        if not success:
            logger.warning(f"Simulation_queries with id {id} not found for deletion")
            raise HTTPException(status_code=404, detail="Simulation_queries not found")
        
        logger.info(f"Simulation_queries {id} deleted successfully")
        return {"message": "Simulation_queries deleted successfully", "id": id}
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error deleting simulation_queries {id}: {str(e)}", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Internal server error: {str(e)}")