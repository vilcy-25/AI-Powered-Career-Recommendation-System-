from flask import Flask, render_template, request, jsonify, session
import pandas as pd
import os
from models.utils import get_career_recommendations, get_skill_suggestions
from models.recommender import CareerRecommenderAI

app = Flask(__name__)
app.secret_key = 'your-secret-key-here'

# Load data
careers_df = pd.read_csv('data/careers.csv')
skills_df = pd.read_csv('data/skills.csv')

# Initialize and train AI model
ai_model = CareerRecommenderAI()
ai_model.train(careers_df)

@app.route('/')
def index():
    """Home page"""
    skills = skills_df['skill'].tolist()
    categories = skills_df['category'].unique().tolist()
    
    # Create a dictionary of skills by category
    category_skills = {}
    for category in categories:
        category_skills[category] = skills_df[skills_df['category'] == category]['skill'].tolist()
    
    return render_template('index.html', skills=skills, categories=categories, category_skills=category_skills)

@app.route('/recommend', methods=['POST'])
def recommend():
    """Get career recommendations"""
    try:
        # Get user inputs
        user_skills = request.form.getlist('skills[]')
        user_interests = [request.form.get('interests', '')]
        
        # Get recommendations
        recommendations = get_career_recommendations(
            user_skills, 
            user_interests, 
            careers_df,
            top_n=3
        )
        
        # Get skill suggestions
        skill_suggestions = get_skill_suggestions(
            user_skills, 
            recommendations, 
            careers_df
        )
        
        return render_template(
            'results.html', 
            recommendations=recommendations,
            skill_suggestions=skill_suggestions,
            user_skills=user_skills
        )
    
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True)