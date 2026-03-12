import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import nltk
import re

# Download NLTK data
try:
    nltk.data.find('tokenizers/punkt')
except LookupError:
    nltk.download('punkt')
    nltk.download('stopwords')

def preprocess_text(text):
    text = text.lower()
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    text = ' '.join(text.split())
    return text

def calculate_skill_match(user_skills, career_skills):
    if not user_skills or not career_skills:
        return 0
    
    user_skills_set = set(skill.lower().strip() for skill in user_skills)
    career_skills_set = set(skill.lower().strip() for skill in career_skills)
    
    if not career_skills_set:
        return 0
    
    matching_skills = user_skills_set.intersection(career_skills_set)
    match_percentage = (len(matching_skills) / len(career_skills_set)) * 100
    
    return round(match_percentage, 2)

def get_career_recommendations(user_skills, user_interests, careers_df, top_n=5):
    recommendations = []
    
    for _, career in careers_df.iterrows():
        career_skills = career['required_skills'].split(', ')
        skill_match = calculate_skill_match(user_skills, career_skills)
        
        career_description = preprocess_text(career['description'])
        user_interests_text = preprocess_text(' '.join(user_interests))
        
        tfidf = TfidfVectorizer(max_features=100, stop_words='english')
        
        try:
            tfidf_matrix = tfidf.fit_transform([user_interests_text, career_description])
            interest_similarity = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:2])[0][0] * 100
        except:
            interest_similarity = 0
        
        overall_score = (skill_match * 0.6) + (interest_similarity * 0.4)
        
        recommendations.append({
            'career': career['career'],
            'description': career['description'],
            'required_skills': career['required_skills'],
            'avg_salary': career['avg_salary'],
            'education': career['education'],
            'outlook': career['outlook'],
            'skill_match': skill_match,
            'interest_match': round(interest_similarity, 2),
            'overall_score': round(overall_score, 2)
        })
    
    recommendations.sort(key=lambda x: x['overall_score'], reverse=True)
    return recommendations[:top_n]

def get_skill_suggestions(user_skills, recommendations, careers_df):
    suggestions = []
    
    for rec in recommendations:
        career_skills = set(rec['required_skills'].split(', '))
        user_skills_set = set(skill.strip() for skill in user_skills)
        
        missing_skills = career_skills - user_skills_set
        
        if missing_skills:
            suggestions.append({
                'career': rec['career'],
                'missing_skills': list(missing_skills)
            })
    
    return suggestions