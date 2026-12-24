from sqlalchemy.ext.asyncio import create_async_engine,async_sessionmaker,AsyncSession
from settings import settings

engine=create_async_engine(settings.get_url("asyncpg"))

session=async_sessionmaker(engine)


async def get_db() -> AsyncSession:
    async with session() as db:
        try:
            yield db
            await db.commit()
        except:
            await db.rollback()