# EduPrompt AI: Privacy Assistant

1. `python -m venv venv`, then activate it (`venv\Scripts\activate` on Windows, `source venv/bin/activate` otherwise)
2. `pip install -r requirements.txt`
3. Set `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL` (any OpenAI-compatible API)
4. `python evaluate.py` (first run downloads the embedding model)
5. `uvicorn main:app --reload`, then open http://localhost:8000/docs

Frontend: copy `PrivacyChat.jsx` into your React + Tailwind app.

Flow: question → embed → top 3 policy sections → LLM answers from those only → citation check.

Edit `privacy_policy.md` to match what your system really does, then restart.
Before deployment, add your login check and rate limiting to the endpoint.
