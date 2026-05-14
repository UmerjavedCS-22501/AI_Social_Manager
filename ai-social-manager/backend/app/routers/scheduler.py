from fastapi import APIRouter

router = APIRouter()

@router.get("/queue")
async def get_queue():
    # TODO: Return upcoming posts
    return []
