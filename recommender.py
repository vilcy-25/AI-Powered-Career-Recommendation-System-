import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import joblib

class CareerRecommenderAI:
    def __init__(self):
        self.model = None
        self.label_encoder = LabelEncoder()
        
    def prepare_data(self, careers_df):
        features = []
        labels = []
        
        for _, career in careers_df.iterrows():
            skill_count = len(career['required_skills'].split(', '))
            salary_norm = career['avg_salary'] / 200000
            
            feature_vector = [
                skill_count,
                salary_norm,
                1 if 'Technical' in career['required_skills'] else 0,
                1 if 'Communication' in career['required_skills'] else 0
            ]
            
            features.append(feature_vector)
            labels.append(career['career'])
        
        return np.array(features), np.array(labels)
    
    def train(self, careers_df):
        X, y = self.prepare_data(careers_df)
        y_encoded = self.label_encoder.fit_transform(y)
        
        X_train, X_test, y_train, y_test = train_test_split(
            X, y_encoded, test_size=0.2, random_state=42
        )
        
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.model.fit(X_train, y_train)
        
        accuracy = self.model.score(X_test, y_test)
        print(f"Model accuracy: {accuracy:.2f}")
        
        return accuracy