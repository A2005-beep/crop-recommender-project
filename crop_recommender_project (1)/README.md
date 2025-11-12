
AI Crop Recommender - Project Scaffold
=====================================

Backend (FastAPI)
-----------------
Location: backend/

1. (Optional) Create a Python virtual environment.
2. Install requirements:
   pip install -r requirements.txt
3. Set environment variables:
   OPENWEATHER_API_KEY=your_openweather_api_key  (optional, for weather auto-fetch)
4. Run the server:
   uvicorn app:app --reload --host 0.0.0.0 --port 8000
5. Endpoints:
   GET /metadata
   POST /predict  (JSON body with latitude, longitude, optional temperature_c, humidity, ph, N,P,K,rainfall,soil_type)

Frontend (React + Tailwind)
---------------------------
Location: frontend/

A minimal React app is included. To run:
1. cd frontend
2. npm install
3. Set env vars in .env: REACT_APP_API_URL=http://localhost:8000 REACT_APP_OPENWEATHER_KEY=your_key
4. npm start

Model & metadata are included in backend/ (model.joblib, label_encoder.joblib, model_metadata.json)

Notes:
- SoilGrids integration is best-effort. The SoilGrids 'query' endpoint returns complex JSON; server returns raw soil data in /predict response for advanced parsing.
- Voice assistant is implemented on the frontend using the Web Speech API (TTS). For higher-quality voices use cloud TTS services.
