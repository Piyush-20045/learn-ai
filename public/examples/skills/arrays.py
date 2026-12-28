"""Compare class frequencies and compute dot products in one batch."""
import numpy as np
import pandas as pd

tickets = pd.DataFrame({"label": ["billing", "access", "billing", "billing"]})
counts = tickets.groupby("label").size()
print(counts.to_dict())
assert counts["billing"] / len(tickets) == 0.75

# Each matrix row represents one key. The query has two coordinates.
keys = np.array([[1, 0], [0, 1], [1, 1]])
query = np.array([2, 3])
scores = keys @ query
print(keys.shape, scores.tolist())
assert scores.tolist() == [2, 3, 5]
try:
    keys @ np.array([2, 3, 4])
except ValueError:
    print("Rejected a query with the wrong width")
else:
    raise AssertionError("Expected incompatible dimensions")
