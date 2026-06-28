# InsightAI Sentiment Dashboard

An end-to-end asynchronous data analytics platform designed for corporate feedback streams. This business intelligence application features a custom regex-driven text cleaning pipeline, a Scikit-Learn machine learning pipeline (TF-IDF + LinearSVC), and a production-grade FastAPI backend that services an interactive React dashboard built with Tailwind CSS.

## Key Features
- **Bulk Dataset Processing:** Accepting multi-row `.csv` files for instantaneous batch machine learning predictions.
- **Defensive API Engineering:** Asynchronous file reading using memory streams (`io.BytesIO`) and built-in text sanitization.
- **Visual Analytics Dashboard:** Interactive real-time metrics tracking total review volume alongside positive/negative sentiment breakdown charts.
- **Production-Ready ML Pipeline:** Bundled vectorizer and classification layers packed cleanly into a single production deployment file.

---

## Architecture Stack
- **Frontend:** React, Tailwind CSS, Lucide Icons, Axios
- **Backend:** FastAPI (Python), Uvicorn, Pandas
- **Machine Learning:** Scikit-Learn (`TfidfVectorizer`, `LinearSVC`), Joblib

---

##  Repository Structure
```text
├── backend/
│   ├── clean_data.py       # Custom regex cleaning functions
│   ├── train_model.py     # ML training workflow pipeline
│   ├── main.py            # FastAPI application routing & CORS configurations
│   └── classifier_model.joblib
├── frontend/
│   ├── src/
│   │   ├── App.jsx        # Dashboard UI layout and Axios state engine
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
├── .gitignore
└── README.md

---

## 1. Backend Installation & Boot
cd backend
# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # On Windows use: venv\Scripts\activate

# Install requirements (pandas, fastapi, uvicorn, scikit-learn, joblib)
pip install fastapi uvicorn pandas scikit-learn joblib

# Run the API server
uvicorn main:app --reload

## 2. Frontend Installation & Boot

cd frontend
# Install dependencies
npm install

# Start the local development server
npm run dev