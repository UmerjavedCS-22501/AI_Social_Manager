from fastapi import APIRouter, Request

router = APIRouter()

@router.get("/facebook")
async def verify_fb_webhook(request: Request):
    # TODO: Handle Meta verification challenge
    return request.query_params.get("hub.challenge")

@router.post("/facebook")
async def handle_fb_webhook(data: dict):
    # TODO: Process comments and mentions
    return {"status": "ok"}
