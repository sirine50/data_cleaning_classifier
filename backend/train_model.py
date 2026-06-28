import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.svm import LinearSVC
from sklearn.pipeline import Pipeline
from sklearn.metrics import accuracy_score, classification_report
import joblib



df = pd.read_csv("clean_reviews.csv")

train_data, test_data = train_test_split(df, test_size=0.2, random_state=42)

train_x = train_data["Review_Text"]
train_y = train_data["Actual_Sentiment"]
test_x = test_data["Review_Text"]
test_y = test_data["Actual_Sentiment"]

model_pipeline = Pipeline([
    ("vectorizer", TfidfVectorizer()),
    ("classifier", LinearSVC())
])

model_pipeline.fit(train_x, train_y)
print("trained completed")

y_pred = model_pipeline.predict(test_x)


accuracy = accuracy_score(test_y, y_pred)
print(f"Overall Accuracy: {accuracy * 100:.2f}%")

print(classification_report(test_y, y_pred))

joblib.dump(model_pipeline, "classifier_model.joblib")
print("model saved")
  