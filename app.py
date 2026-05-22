from flask import Flask, render_template, request, jsonify
from transformers import pipeline
import os

app = Flask(__name__)

# Load local LLM for analysis (fallback)
try:
    analyzer = pipeline("text-classification", model="distilbert-base-uncased-finetuned-sst-2-english")
except:
    analyzer = None

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/analyze", methods=["POST"])
def analyze():
    text = request.json.get("text", "")
    api_key = request.json.get("api_key", "")
    use_custom_llm = request.json.get("use_custom_llm", False)
    
    # Placeholder: Basic readability analysis
    readability = {
        "grade_level": 8,  # Flesch-Kincaid placeholder
        "adverbs": text.lower().count("ly "),
        "passive_voice": text.lower().count(" by "),
        "complex_sentences": text.count(".") - text.count("!")
    }
    
    # Placeholder: LLM suggestions
    suggestions = []
    if use_custom_llm and api_key:
        # TODO: Integrate custom LLM API
        suggestions = ["Consider shortening this sentence."]
    elif analyzer:
        # Fallback: Local LLM
        result = analyzer(text[:512])  # Truncate for local model
        suggestions = [f"Tone: {result[0]['label']}"]
    
    return jsonify({
        "readability": readability,
        "suggestions": suggestions
    })

if __name__ == "__main__":
    app.run(debug=True)