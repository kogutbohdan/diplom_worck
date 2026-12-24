from pydantic_settings import BaseSettings,SettingsConfigDict
from pathlib import Path

ENV_PATH = Path(__file__).resolve().parents[3] / ".env"

print("ENV PATH:", ENV_PATH)
print("FILE EXISTS:", ENV_PATH.exists())



class Settings(BaseSettings):
    user_db:str
    password_db:str
    db:str

    def get_url(self,driver):
        return f"postgresql+{driver}://{self.user_db}:{self.password_db}@localhost:5432/{self.db}"

    model_config=SettingsConfigDict(
        env_file=ENV_PATH,
        env_file_encoding="utf-8"
    )

settings=Settings()