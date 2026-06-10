import { useState } from 'react';

export default function App() {
  const [docA, setDocA] = useState('');
  const [docB, setDocB] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleCompare() {
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch('/api/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doc_a: docA, doc_b: docB })
      });
      const data = await response.json();
      setResult(data);
    } catch (error) {
      setResult({ error: 'Unable to compare documents. Make sure the backend is running.' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#0f172a', minHeight: '100vh', color: '#e5eefb', padding: 24 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <h1 style={{ fontSize: 32, marginBottom: 8 }}>DiffDoc Analyzer</h1>
        <p style={{ color: '#bfdbfe', marginBottom: 24 }}>Compare two documents and get similarity, differences, and risk guidance.</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <label style={cardStyle}>
            <span>Document A</span>
            <textarea value={docA} onChange={(e) => setDocA(e.target.value)} rows={12} style={textareaStyle} placeholder="Paste the first document here..." />
          </label>
          <label style={cardStyle}>
            <span>Document B</span>
            <textarea value={docB} onChange={(e) => setDocB(e.target.value)} rows={12} style={textareaStyle} placeholder="Paste the second document here..." />
          </label>
        </div>

        <button onClick={handleCompare} disabled={loading || !docA.trim() || !docB.trim()} style={buttonStyle}>
          {loading ? 'Analyzing…' : 'Compare Documents'}
        </button>

        {result && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginTop: 24 }}>
            <article style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Summary</h2>
              {result.error ? <p style={{ color: '#fecaca' }}>{result.error}</p> : (
                <>
                  <p><strong>Similarity:</strong> {result.similarity}%</p>
                  <p><strong>Risk level:</strong> {result.risk_level}</p>
                  <p><strong>Risk explanation:</strong> {result.risk_explanation}</p>
                </>
              )}
            </article>
            <article style={cardStyle}>
              <h2 style={{ marginTop: 0 }}>Key Differences</h2>
              {result.error ? null : (
                <ul style={{ paddingLeft: 18, color: '#dbeafe' }}>
                  {result.differences.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
            </article>
          </div>
        )}
      </div>
    </div>
  );
}

const cardStyle = {
  background: '#111827', border: '1px solid #1f2937', borderRadius: 14, padding: 16, display: 'flex', flexDirection: 'column', gap: 8
};

const textareaStyle = {
  width: '100%', borderRadius: 10, border: '1px solid #334155', background: '#020617', color: '#eff6ff', padding: 12, resize: 'vertical'
};

const buttonStyle = {
  marginTop: 18, padding: '12px 18px', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', cursor: 'pointer', fontWeight: 700
};
