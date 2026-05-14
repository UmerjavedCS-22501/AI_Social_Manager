from fastapi import APIRouter

router = APIRouter()

@router.get("/summary/{business_id}")
async def get_analytics_summary(business_id: int):
    # TODO: Fetch metrics from DB
    return {"likes": 0, "reach": 0}
