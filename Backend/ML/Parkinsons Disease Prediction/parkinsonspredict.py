#!/usr/bin/env python3
"""
parkinsons_predict.py

Usage:
    python parkinsons_predict.py <feat1> <feat2> ... <featN>

- Loads 'parkinsons_model.pkl' from the same directory.
- If the model has attribute `n_features_in_`, the script requires exactly that many numeric args.
- Prints a single integer (0 or 1) to stdout.
"""

import joblib
import sys
import os
import numpy as np
import warnings

def feature_create(values):
    """Convert iterable of strings to numpy array shape (1, n_features)."""
    try:
        floats = [float(v) for v in values]
        return np.array([floats], dtype=float)
    except Exception as e:
        raise ValueError(f"Invalid numeric input: {e}")

def main():
    warnings.filterwarnings("ignore", category=UserWarning)
    warnings.filterwarnings("ignore", category=FutureWarning)
    warnings.filterwarnings("ignore", category=DeprecationWarning)

    script_dir = os.path.dirname(__file__)
    model_path = os.path.join(script_dir, "parkinsons_model.pkl")

    # Load model
    try:
        model = joblib.load(model_path)
    except Exception as e:
        print(f"Error loading model '{model_path}': {e}", file=sys.stderr)
        sys.exit(2)

    # Determine expected feature count if available
    expected = None
    try:
        if hasattr(model, "n_features_in_"):
            expected = int(getattr(model, "n_features_in_"))
        # Some pipelines/estimators may expose named attributes differently; try estimator_ or steps
        # but keep it simple and rely on n_features_in_ when available.
    except Exception:
        expected = None

    # If model tells expected count, enforce it
    if expected is not None:
        if len(sys.argv) != expected + 1:
            print(f"Error: Model expects {expected} features. Usage:", file=sys.stderr)
            print(f"  python {os.path.basename(__file__)} " + " ".join([f"<f{i+1}>" for i in range(expected)]), file=sys.stderr)
            sys.exit(3)
    else:
        # no expectation from model; require at least 1 arg
        if len(sys.argv) < 2:
            print(f"Error: This script expects model feature values as command-line arguments.", file=sys.stderr)
            print(f"Usage: python {os.path.basename(__file__)} <f1> <f2> ... <fN>", file=sys.stderr)
            sys.exit(3)

    # Build features
    try:
        input_values = sys.argv[1:]
        features = feature_create(input_values)
    except Exception as e:
        print(f"Error creating feature array: {e}", file=sys.stderr)
        sys.exit(4)

    # If expected exists, ensure features shape matches
    if expected is not None and features.shape[1] != expected:
        print(f"Error: Provided {features.shape[1]} features but model expects {expected}.", file=sys.stderr)
        sys.exit(5)

    # Predict
    try:
        pred = model.predict(features)
        # ensure integer output
        print(int(pred[0]))
    except Exception as e:
        print(f"Error during prediction: {e}", file=sys.stderr)
        sys.exit(6)

if __name__ == "__main__":
    main()
