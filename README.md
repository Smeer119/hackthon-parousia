# hackthon-parousia
# 🚢 Titanic Survivability Prediction App (Hackathon Project)

An interactive platform powered by a **FastAPI Machine Learning Backend** and a beautiful **Next.js Dashboard**. 

## 📸 Demo Screenshots
Follow the links below to see the interactive interface generated from the data:
![Dashboard Overview](frontend/public/Screenshot%202026-03-25%20024716.png)
![Data Explorer](frontend/public/Screenshot%202026-03-25%20024727.png)
![Prediction Pipeline](frontend/public/Screenshot%202026-03-25%20024740.png)
![Metrics & Evaluation](frontend/public/Screenshot%202026-03-25%20024750.png)

## 🧠 What We've Done
1. **Dynamic Feature Engineering**: Built a pipeline to automatically handle missing data (smarter Age grouping), clean text parameters (Cabin/Tickets), and generate complex passenger traits in real-time.
2. **Interactive UI Interface**: Engineered a Next.js `recharts` dashboard connecting your passenger attributes directly to live models.
3. **Data Parity**: Set the backend to execute fully on the exclusive **`Titanic-Dataset.csv`** provided for the hackathon. 

## 🤖 Models We Used
To ensure maximum accuracy, our FastAPI backend dynamically reads the dataset on boot-up and automatically trains three robust models to compare results:
* **🌲 Random Forest:** An ensemble decision tree tracking overall patterns.
* **📈 Logistic Regression:** Excellent baseline tracking distinct splits in passenger traits.
* **🚀 XGBoost:** A gradient-boosted algorithm handling non-linear variables with pinpoint precision.

---

## 🚀 How to Start the App

You will need two terminal windows open simultaneously:

### 1. Start the Machine Learning Backend
```bash
cd backend
pip install fastapi uvicorn pandas numpy scikit-learn xgboost joblib pydantic python-multipart
python -m uvicorn main:app --reload
```
*(Wait ~30s on the first run for models to train. Runs on port 8000)*

### 2. Start the Frontend Dashboard
```bash
cd frontend
npm install
npm run dev
```
*(Runs on port 3000)*

---

## 🧪 Quick Test Checklist
- [ ] Ensure `pipeline.pkl` and `models.pkl` generate successfully inside the `/backend` folder.
- [ ] Visit `http://localhost:3000` to review the dashboard charts.
- [ ] Modify the Passenger Input Form and click **Submit**. Confirm the survival probability scores update live based on your 3 ML models.
