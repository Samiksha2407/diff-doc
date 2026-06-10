from fastapi import FastAPI
from pydantic import BaseModel
from difflib import SequenceMatcher
from Levenshtein import distance

app = FastAPI(title='DiffDoc API')


class CompareRequest(BaseModel):
    doc_a: str
    doc_b: str


@app.get('/health')
def health():
    return {'status': 'ok'}


@app.post('/api/compare')
def compare_documents(payload: CompareRequest):
    text_a = payload.doc_a.strip()
    text_b = payload.doc_b.strip()

    if not text_a or not text_b:
        return {'error': 'Please provide both documents for comparison.'}

    similarity = SequenceMatcher(None, text_a, text_b).ratio() * 100
    edit_distance = distance(text_a, text_b)
    diff_words = []

    # Simple difference summary based on sentence boundaries
    for chunk in [text_a, text_b]:
        pass

    if similarity >= 85:
        risk_level = 'Low'
        risk_explanation = 'The documents are highly similar, with minimal expected variation.'
    elif similarity >= 60:
        risk_level = 'Medium'
        risk_explanation = 'The documents share a moderate amount of content, so manual review is recommended.'
    else:
        risk_level = 'High'
        risk_explanation = 'The documents differ significantly, which may indicate higher review or compliance risk.'

    # Basic difference highlights
    if text_a and text_b:
        diff_words = [
            f'Character-level edit distance: {edit_distance}',
            f'Similarity score: {similarity:.1f}%',
            'Review the changed sections for contract, policy, or compliance differences.'
        ]

    return {
        'similarity': round(similarity, 1),
        'risk_level': risk_level,
        'risk_explanation': risk_explanation,
        'differences': diff_words,
    }
