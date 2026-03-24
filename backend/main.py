from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, roc_auc_score, confusion_matrix
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from xgboost import XGBClassifier
import joblib
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

pipeline_data = {}
models_store = {}

def engineer_features(df):
    df_feat = df.copy()
    
    if 'Age' in df_feat.columns:
        df_feat['Age'] = df_feat['Age'].fillna(28)
        
    if 'Embarked' in df_feat.columns:
        df_feat['Embarked'] = df_feat['Embarked'].fillna('S')
        
    if 'Cabin' in df_feat.columns:
        df_feat.drop(columns=['Cabin'], inplace=True)
    if 'Ticket' in df_feat.columns:
        df_feat.drop(columns=['Ticket'], inplace=True)
        
    if 'Name' in df_feat.columns:
        df_feat['Title'] = df_feat['Name'].str.extract(r' ([A-Za-z]+)\.')
        df_feat['Title'] = df_feat['Title'].replace(['Lady', 'Countess','Capt', 'Col', 'Don', 'Dr', 'Major', 'Rev', 'Sir', 'Jonkheer', 'Dona'], 'Rare')
        df_feat['Title'] = df_feat['Title'].replace('Mlle', 'Miss')
        df_feat['Title'] = df_feat['Title'].replace('Ms', 'Miss')
        df_feat['Title'] = df_feat['Title'].replace('Mme', 'Mrs')
    else:
        df_feat['Title'] = df_feat.apply(lambda row: 'Mr' if row['Sex'] == 'male' else ('Miss' if getattr(row, 'Age', 28) < 18 else 'Mrs'), axis=1)

    df_feat['FamilySize'] = df_feat.get('SibSp', 0) + df_feat.get('Parch', 0) + 1
    df_feat['IsAlone'] = (df_feat['FamilySize'] == 1).astype(int)
    
    if 'Age' in df_feat.columns:
        df_feat['AgeBand'] = np.digitize(df_feat['Age'], bins=[16, 32, 48, 64])

    if 'Fare' in df_feat.columns:
        df_feat['Fare'] = df_feat['Fare'].fillna(32.2) 
        df_feat['FareBand'] = np.digitize(df_feat['Fare'], bins=[7.91, 14.45, 31.0])

    return df_feat

def preprocess_for_model(df_feat, is_training=False):
    if is_training:
        pipeline_data['le_sex'] = LabelEncoder()
        df_feat['Sex'] = pipeline_data['le_sex'].fit_transform(df_feat['Sex'])
    else:
        try:
            df_feat['Sex'] = pipeline_data['le_sex'].transform(df_feat['Sex'])
        except:
            df_feat['Sex'] = 0

    df_encoded = pd.get_dummies(df_feat, columns=['Embarked', 'Title'], drop_first=False)
    
    if not is_training and 'train_cols' in pipeline_data:
        for col in pipeline_data['train_cols']:
            if col not in df_encoded.columns:
                df_encoded[col] = 0
        df_encoded = df_encoded[pipeline_data['train_cols']]
        
    return df_encoded

def build_models():
    if not os.path.exists('Titanic-Dataset.csv'):
        return
        
    df = pd.read_csv('Titanic-Dataset.csv')
    df_feat = engineer_features(df)
    
    df_original = pd.read_csv('Titanic-Dataset.csv')
    df_feat['Age'] = df_original['Age'].fillna(df_original.groupby(['Pclass', 'Sex'])['Age'].transform('median'))
    df_feat['AgeBand'] = pd.cut(df_feat['Age'], bins=5, labels=False)
    df_feat['FareBand'] = pd.qcut(df_feat['Fare'], q=4, labels=False)
    
    y = df_feat['Survived'] if 'Survived' in df_feat.columns else None
    X_raw = df_feat.drop(columns=['Survived', 'PassengerId', 'Name'] + [c for c in ['Cabin', 'Ticket'] if c in df_feat.columns])
    
    X = preprocess_for_model(X_raw, is_training=True)
    pipeline_data['train_cols'] = X.columns.tolist()
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    pipeline_data['scaler'] = scaler
    
    rf = RandomForestClassifier(n_estimators=100, max_depth=5, random_state=42)
    lr = LogisticRegression(max_iter=1000, random_state=42)
    xgb = XGBClassifier(n_estimators=100, learning_rate=0.05, early_stopping_rounds=10, random_state=42)
    
    metrics = []
    
    for name, clf in [('Random Forest', rf), ('Logistic Regression', lr), ('XGBoost', xgb)]:
        if name == 'XGBoost':
            eval_set = [(X_test_scaled, y_test)]
            clf.fit(X_train_scaled, y_train, eval_set=eval_set, verbose=False)
        else:
            clf.fit(X_train_scaled, y_train)
            
        y_pred = clf.predict(X_test_scaled)
        y_prob = clf.predict_proba(X_test_scaled)[:, 1]
        
        cm = confusion_matrix(y_test, y_pred).tolist()
        
        cv_scores = cross_val_score(
            XGBClassifier(n_estimators=100, learning_rate=0.05, random_state=42) if name=='XGBoost' else clf, 
            X_train_scaled, y_train, cv=5
        )
        
        feature_importance = clf.feature_importances_.tolist() if name != 'Logistic Regression' else clf.coef_[0].tolist()
        feature_pairs = [{"feature": c, "importance": i} for c, i in zip(X.columns, feature_importance)]
        feature_pairs = sorted(feature_pairs, key=lambda x: abs(x["importance"]), reverse=True)[:10]

        metrics.append({
            "model": name,
            "accuracy": accuracy_score(y_test, y_pred),
            "precision": precision_score(y_test, y_pred),
            "recall": recall_score(y_test, y_pred),
            "f1": f1_score(y_test, y_pred),
            "roc_auc": roc_auc_score(y_test, y_prob),
            "cv_mean": cv_scores.mean(),
            "cv_std": cv_scores.std(),
            "confusion_matrix": cm,
            "feature_importance": feature_pairs
        })
        
        models_store[name] = clf
        
    pipeline_data['metrics'] = metrics
    joblib.dump(pipeline_data, 'pipeline.pkl')
    joblib.dump(models_store, 'models.pkl')

@app.on_event("startup")
def startup():
    build_models()

@app.get("/api/metrics")
def get_metrics():
    return {
        "metrics": pipeline_data.get('metrics', []),
        "features": pipeline_data.get('train_cols', [])
    }

class PassengerInput(BaseModel):
    Pclass: int
    Sex: str
    Age: float
    SibSp: int
    Parch: int
    Fare: float
    Embarked: str

@app.post("/api/predict")
def predict(passenger: PassengerInput):
    df = pd.DataFrame([passenger.dict()])
    df_feat = engineer_features(df)
    X = preprocess_for_model(df_feat, is_training=False)
    X_scaled = pipeline_data['scaler'].transform(X)
    
    predictions = {}
    for name, clf in models_store.items():
        prob = clf.predict_proba(X_scaled)[0][1]
        predictions[name] = float(prob)
        
    return {"predictions": predictions}
