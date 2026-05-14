from twilio.rest import Client
from app.config import settings

client = Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)

async def send_whatsapp_report(to_number: str, report_text: str):
    # TODO: Twilio WhatsApp logic
    # message = client.messages.create(...)
    pass
