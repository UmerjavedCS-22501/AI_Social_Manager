from fastapi import APIRouter

router = APIRouter()

@router.post("/easypaisa-webhook")
async def easypaisa_callback(data: dict):
    # TODO: Verify manual transfer/webhook
    return {"status": "verified"}
