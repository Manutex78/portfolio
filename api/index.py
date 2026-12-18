"""Vercel entry point.

Vercel turns every .py file in /api into its own function, so the real code
lives in /backend and this file only exposes its app. vercel.json routes every
/api/* request here.
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "backend"))

from app.main import app  # noqa: E402

__all__ = ["app"]
