"""
Utility module for loading and using the RoBERTa model for rating prediction.
"""
import os
from transformers import RobertaForSequenceClassification, RobertaTokenizer
import torch

# Global variables to cache the model and tokenizer
_model = None
_tokenizer = None

def get_model_path():
    """Get the path to the model directory."""
    return os.path.join(os.path.dirname(__file__), 'model')

def load_model():
    """Load the RoBERTa model and tokenizer. Uses caching to avoid reloading."""
    global _model, _tokenizer
    
    if _model is None or _tokenizer is None:
        model_path = get_model_path()
        
        # Load tokenizer
        _tokenizer = RobertaTokenizer.from_pretrained(model_path)
        
        # Load model
        _model = RobertaForSequenceClassification.from_pretrained(model_path)
        _model.eval()  # Set to evaluation mode
        
        # Use CPU for inference (change to 'cuda' if GPU is available)
        device = torch.device('cpu')
        _model.to(device)
    
    return _model, _tokenizer

def predict_rating(review_text):
    """
    Predict the star rating (1-5) for a given review text.
    
    Args:
        review_text (str): The review text to analyze
        
    Returns:
        int: Predicted rating from 1 to 5
    """
    try:
        # Load model and tokenizer
        model, tokenizer = load_model()
        
        # Tokenize the input text
        inputs = tokenizer(
            review_text,
            truncation=True,
            padding=True,
            max_length=512,
            return_tensors='pt'
        )
        
        # Move inputs to the same device as the model
        device = next(model.parameters()).device
        inputs = {k: v.to(device) for k, v in inputs.items()}
        
        # Make prediction
        with torch.no_grad():
            outputs = model(**inputs)
            predictions = torch.nn.functional.softmax(outputs.logits, dim=-1)
            predicted_class = torch.argmax(predictions, dim=-1).item()
        
        # Map LABEL_0 (0) to rating 1, LABEL_1 (1) to rating 2, etc.
        # So: LABEL_0 -> 1 star, LABEL_1 -> 2 stars, ..., LABEL_4 -> 5 stars
        rating = predicted_class + 1
        
        # Ensure rating is between 1 and 5 (safety check)
        rating = max(1, min(5, rating))
        
        return rating
        
    except Exception as e:
        # If prediction fails, return a default rating of 3
        print(f"Error predicting rating: {e}")
        return 3

