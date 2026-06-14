"""
diabetes_predict.py

Usage:
    python diabetes_predict.py <feat1> <feat2> ... <feat8>

Expects 8 numeric features (Pima-style). Loads diabetes_model.pkl from the same directory
and prints a single integer prediction (0 or 1) to stdout.
"""

import joblib
import sys
import os
import numpy as np
import warnings

EXPECTED_ARGS = 8

def feature_create(values):
    """
    values: iterable of strings (length EXPECTED_ARGS)
    returns: numpy array shape (1, EXPECTED_ARGS) of floats
    """
    try:
        floats = [float(v) for v in values]
        return np.array([floats], dtype=float)
    except Exception as e:
        raise ValueError(f"Invalid input values: {e}")

def main():
    # Basic arg count check
    if len(sys.argv) != EXPECTED_ARGS + 1:
        print(f"Error: Expected {EXPECTED_ARGS} numeric arguments. Usage:", file=sys.stderr)
        print(f"  python {os.path.basename(__file__)} " + " ".join([f"<f{i+1}>" for i in range(EXPECTED_ARGS)]), file=sys.stderr)
        sys.exit(1)

    # Suppress noisy warnings if needed
    warnings.filterwarnings("ignore", category=UserWarning)
    warnings.filterwarnings("ignore", category=FutureWarning)
    warnings.filterwarnings("ignore", category=DeprecationWarning)

    script_dir = os.path.dirname(__file__)
    model_path = os.path.join(script_dir, "diabetes_model.pkl")

    # Load the model
    try:
        model = joblib.load(model_path)
    except Exception as e:
        print(f"Error loading model '{model_path}': {e}", file=sys.stderr)
        sys.exit(2)

    # Build features
    try:
        input_values = sys.argv[1:]
        features = feature_create(input_values)
    except Exception as e:
        print(f"Error creating features: {e}", file=sys.stderr)
        sys.exit(3)

    # Predict
    try:
        pred = model.predict(features)
        # coerce to int for clean output
        print(int(pred[0]))
    except Exception as e:
        print(f"Error during prediction: {e}", file=sys.stderr)
        sys.exit(4)

if __name__ == "__main__":
    main()
