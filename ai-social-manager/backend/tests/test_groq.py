import pytest
from app.services.groq_service import generate_caption

@pytest.mark.asyncio
async def test_generate_caption():
    res = await generate_caption("test prompt")
    assert res is not None
