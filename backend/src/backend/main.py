from fastapi import FastAPI
from db.settings import*
import uvicorn

app=FastAPI()


if __name__=="__main__":
    uvicorn.run("main:app",reload=True)