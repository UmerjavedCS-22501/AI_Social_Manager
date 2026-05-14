from apscheduler.schedulers.asyncio import AsyncIOScheduler

scheduler = AsyncIOScheduler()

def start_scheduler():
    # TODO: Add job to check post_queue every minute
    scheduler.start()
