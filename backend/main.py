from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import joblib
import pandas as pd
import os, io
from clean_data import clean_text

app = FastAPI()

origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

MODEL_PATH = "classifier_model.joblib"

if not os.path.exists(MODEL_PATH):
    raise RuntimeError(f"Critical Error: '{MODEL_PATH}' not found. Did you run train_model.py first?")

model = joblib.load(MODEL_PATH)

@app.get("/")
def root():
    return {"detail": "the server is running"}

@app.post("/upload")
async def update(file: UploadFile= File(...)):
    if not file.filename.endswith(".csv"):
        raise HTTPException(status_code=400, detail="Invalid file type. Must be a csv")
    
    con = await file.read()
    df = pd.read_csv(io.BytesIO(con))

    if "Review_Text" not in df.columns:
        raise HTTPException(status_code=400, detail="SV must contain a 'Review_Text' column.")
    
    df["clean_reviews"] = df["Review_Text"].apply(clean_text)
    df["clean_reviews"] = df["clean_reviews"].str.strip()
    df = df[df["clean_reviews"] != ""]

    df["sentiments"] = model.predict(df["clean_reviews"].astype(str))

    counts = df["sentiments"].value_counts().to_dict()

    sentiments = df[["clean_reviews", "sentiments"]].to_dict(orient="records")
    
    return {
        "filename": file.filename,
        "total_reviews": len(df),
        "summary": counts,
        "reviews": sentiments
    }
