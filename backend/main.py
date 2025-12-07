from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import httpx
import os
from dotenv import load_dotenv
from typing import Dict, Any

load_dotenv()

app = FastAPI(title="Air Quality API (WAQI)")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


WAQI_TOKEN = os.getenv("WAQI_TOKEN")
if not WAQI_TOKEN:
    raise ValueError("WAQI_TOKEN not found in environment variables")


@app.get("/aqi")
async def get_aqi(city: str = "delhi", parameters: str = "aqi,pm25,pm10") -> Dict[str, Any]:
   
    try:
        url = f"https://api.waqi.info/feed/{city}/?token={WAQI_TOKEN}"
        async with httpx.AsyncClient() as client:
            response = await client.get(url)
            response.raise_for_status()
            data = response.json()

        if data["status"] != "ok":
            return {"city": city, "error": "Failed to fetch data"}

        iaqi = data["data"].get("iaqi", {})
        results = {}
        requested_params = [p.strip().lower() for p in parameters.split(",")]

        for param in requested_params:
            if param == "aqi":
                results["aqi"] = data["data"]["aqi"]
            elif param in iaqi:
                results[param] = iaqi.get(param, {}).get("v")

        return {"city": city, **results}

    except Exception as e:
        return {"city": city, "error": str(e)}



@app.get("/")
async def root():
    return {"message": "Air Quality API (WAQI) is running"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
