import os
import re
import joblib
import pandas as pd
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

MODELS_DIR = os.path.join(os.path.dirname(__file__), 'models')
DATASET_PATH = os.path.join(os.path.dirname(__file__), 'data', 'feedback_dataset.csv')
SENTIMENT_MODEL_PATH = os.path.join(MODELS_DIR, 'sentiment_model.pkl')
CATEGORY_MODEL_PATH = os.path.join(MODELS_DIR, 'category_model.pkl')

_sentiment_model = None
_category_model = None


def clean_text(text: str) -> str:
    """Preprocess text by lowercasing and removing noise."""
    if not text:
        return ""
    text = text.lower()
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    text = re.sub(r'[^a-zA-Z0-9\s.,!?]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def train_models():
    """Train Scikit-Learn TF-IDF pipelines on feedback_dataset.csv and save to models/."""
    os.makedirs(MODELS_DIR, exist_ok=True)
    if not os.path.exists(DATASET_PATH):
        raise FileNotFoundError(f"Training dataset not found at {DATASET_PATH}")

    df = pd.read_csv(DATASET_PATH)
    df['clean_text'] = df['feedback_text'].apply(clean_text)

    # 1. Sentiment Classifier Pipeline
    sentiment_pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(ngram_range=(1, 2), stop_words='english', min_df=1)),
        ('clf', LogisticRegression(max_iter=1000, C=1.5, random_state=42))
    ])
    sentiment_pipeline.fit(df['clean_text'], df['sentiment'])
    joblib.dump(sentiment_pipeline, SENTIMENT_MODEL_PATH)

    # 2. Category Classifier Pipeline
    category_pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(ngram_range=(1, 2), stop_words='english', min_df=1)),
        ('clf', MultinomialNB(alpha=0.6))
    ])
    category_pipeline.fit(df['clean_text'], df['category'])
    joblib.dump(category_pipeline, CATEGORY_MODEL_PATH)

    print("[ML] Trained and saved Scikit-Learn Sentiment and Category models successfully.")
    return sentiment_pipeline, category_pipeline


def load_models():
    """Load or train the ML models."""
    global _sentiment_model, _category_model
    if _sentiment_model is not None and _category_model is not None:
        return _sentiment_model, _category_model

    if os.path.exists(SENTIMENT_MODEL_PATH) and os.path.exists(CATEGORY_MODEL_PATH):
        try:
            _sentiment_model = joblib.load(SENTIMENT_MODEL_PATH)
            _category_model = joblib.load(CATEGORY_MODEL_PATH)
            return _sentiment_model, _category_model
        except Exception as e:
            print(f"[ML Load Warning] {e}. Re-training models...")

    _sentiment_model, _category_model = train_models()
    return _sentiment_model, _category_model


def extract_key_phrases(text: str, top_n: int = 5):
    """Extract top salient keywords using TF-IDF."""
    cleaned = clean_text(text)
    if len(cleaned.split()) < 3:
        return [w for w in cleaned.split() if len(w) > 3][:top_n]
    try:
        vec = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
        matrix = vec.fit_transform([cleaned])
        feature_names = vec.get_feature_names_out()
        scores = matrix.toarray()[0]
        sorted_indices = np.argsort(scores)[::-1]
        top_words = [feature_names[i] for i in sorted_indices[:top_n] if scores[i] > 0]
        return top_words
    except Exception:
        return [w for w in cleaned.split() if len(w) > 3][:top_n]


def analyze_feedback(text: str):
    """
    Predict sentiment, numeric sentiment score (-1.0 to 1.0),
    category label, extracted keywords, and guidance tips.
    """
    if not text or not text.strip():
        return {
            'sentiment': 'Neutral',
            'sentiment_score': 0.0,
            'category': 'Others',
            'confidence': 0.0,
            'keywords': [],
            'suggestion': 'Start typing your feedback to see live AI insights.'
        }

    s_model, c_model = load_models()
    cleaned = clean_text(text)

    # Sentiment prediction
    sentiment = s_model.predict([cleaned])[0]
    sentiment_probs = s_model.predict_proba([cleaned])[0]
    classes = list(s_model.classes_)
    prob_dict = {cls: float(p) for cls, p in zip(classes, sentiment_probs)}

    pos_p = prob_dict.get('Positive', 0.0)
    neg_p = prob_dict.get('Negative', 0.0)
    # Scaled score between -1.0 and 1.0
    sentiment_score = round(pos_p - neg_p, 2)

    # Category prediction
    category = c_model.predict([cleaned])[0]
    cat_probs = c_model.predict_proba([cleaned])[0]
    max_cat_prob = float(np.max(cat_probs))

    # Extract keywords
    keywords = extract_key_phrases(text, top_n=4)

    # Contextual suggestion for Screen 3
    if sentiment == 'Negative':
        suggestion = "Your feedback seems issue-focused. Consider adding constructive recommendations for improvement."
    elif sentiment == 'Positive':
        suggestion = "Great appreciative feedback! Highlighting specific instances helps reinforce good practices."
    else:
        suggestion = "Balanced neutral feedback. Adding more details will help departments take targeted action."

    return {
        'sentiment': sentiment,
        'sentiment_score': sentiment_score,
        'category': category,
        'confidence': round(max_cat_prob, 2),
        'keywords': keywords,
        'suggestion': suggestion
    }
