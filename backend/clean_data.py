import pandas as pd
import re
import os

REVIEWS_PATH = "messy_reviews.csv"

def clean_text(text:str):
    if not text or not isinstance(text, str):
        return ""
    
    #this is to remove if there is any html
    text = re.sub(r"<[^>]*>", "", text)
    text = text.lower()
    text = text.strip()

    return text

def process_dataset():
    if os.path.exists(REVIEWS_PATH):
        df = pd.read_csv(REVIEWS_PATH)
        df["Review_Text"] = df["Review_Text"].apply(clean_text)
        df = df[df["Review_Text"] != ""]
        df["Actual_Sentiment"] = df["Actual_Sentiment"].astype(str).str.strip().str.capitalize()
        df = df[df["Actual_Sentiment"].isin(["Positive", "Negative"])]
        df.to_csv("clean_reviews.csv", index=False)

process_dataset()
