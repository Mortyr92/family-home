"""Run the integration inside a real (in-memory) Home Assistant."""
from pathlib import Path
import sys

# Import this first, so the test harness does not use its own custom_components folder.
sys.path.insert(0, str(Path(__file__).parents[1]))
import custom_components  # noqa: E402, F401
