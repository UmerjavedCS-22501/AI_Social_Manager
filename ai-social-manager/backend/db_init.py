import asyncio
import psycopg2
from app.config import settings
import os

async def run_migrations():
    # Use sync connection for initial setup if needed, but here we just run SQL
    # Neon link needs to be the sync version for psycopg2 if it's not async
    sync_url = settings.DATABASE_URL.replace("+asyncpg", "")
    
    try:
        conn = psycopg2.connect(sync_url)
        conn.autocommit = True
        cur = conn.cursor()
        
        migration_dir = "migrations"
        files = sorted([f for f in os.listdir(migration_dir) if f.endswith(".sql")])
        
        for file in files:
            print(f"Running migration: {file}...")
            with open(os.path.join(migration_dir, file), "r") as f:
                sql = f.read()
                # Split by semicolon if needed, but executing whole file is usually fine for single block
                # However, for enums and extensions, we execute as one.
                cur.execute(sql)
            print(f"Successfully finished: {file}")
            
        cur.close()
        conn.close()
        print("All migrations completed successfully!")
        
    except Exception as e:
        print(f"Error running migrations: {e}")

if __name__ == "__main__":
    asyncio.run(run_migrations())
