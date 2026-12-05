import React, { useMemo, useState } from 'react';

interface ClauseItem {
  text: string;
  signal: 'Credit risk' | 'Compliance risk' | 'Neutral';
  drivers: string[];
}

const CLAUSES: ClauseItem[] = [
  {
    text: 'Cross-default: failure to pay any debt when due triggers acceleration of all outstanding notes.',
    signal: 'Credit risk',
    drivers: ['Cross-default', 'failure', 'debt', 'acceleration'],
  },
  {
    text: 'Revenue is recognised when control of goods transfers to the customer.',
    signal: 'Neutral',
    drivers: ['Revenue', 'recognised', 'control'],
  },
  {
    text: 'The company may repurchase up to $50 million of shares through 2027.',
    signal: 'Neutral',
    drivers: ['repurchase', 'shares', '$50 million'],
  },
  {
    text: 'A material weakness in internal control over inventory was identified during the audit.',
    signal: 'Compliance risk',
    drivers: ['material weakness', 'internal control', 'audit'],
  },
  {
    text: 'Related-party leases are disclosed in Note 14 and priced at market rates.',
    signal: 'Neutral',
    drivers: ['Related-party', 'disclosed', 'market rates'],
  },
];

const PRESET_QUERIES = [
  'What if we fail to pay our debt?',
  'Any internal control problems?',
  'How is revenue recognised?',
];

const STOPWORDS = new Set([
  'the',
  'what',
  'any',
  'how',
  'are',
  'was',
  'for',
  'and',
  'not',
  'that',
  'with',
  'when',
  'from',
  'all',
  'can',
  'may',
]);

function tokenize(str: string): string[] {
  return str
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w))
    .map((w) => w.slice(0, 4));
}

export const RagIntelDemo: React.FC = () => {
  const [query, setQuery] = useState(PRESET_QUERIES[0]);

  const { scores, maxScore, topIdx } = useMemo(() => {
    const qt = tokenize(query);
    const sc = CLAUSES.map((c) => {
      const ct = tokenize(c.text);
      let overlap = 0;
      qt.forEach((w) => {
        if (ct.includes(w)) overlap++;
      });
      return ct.length ? overlap / Math.sqrt(ct.length) : 0;
    });
    const mx = Math.max(...sc);
    return {
      scores: sc,
      maxScore: mx,
      topIdx: mx > 0 ? sc.indexOf(mx) : -1,
    };
  }, [query]);

  return (
    <div className="demo">
      <div className="qs">
        {PRESET_QUERIES.map((q) => (
          <button
            key={q}
            type="button"
            className={query === q ? 'act' : ''}
            onClick={() => setQuery(q)}
          >
            {q}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Or type a query (e.g. audit, shares, debt)..."
        aria-label="Custom financial clause search"
      />

      <div className="cl">
        {CLAUSES.map((clause, idx) => {
          const isTop = idx === topIdx;
          const pct = maxScore > 0 ? (scores[idx] / maxScore) * 100 : 0;
          return (
            <div key={clause.text} className={isTop ? 'top' : ''}>
              <i style={{ width: `${pct}%` }} />
              <span>
                {clause.text}
                {isTop && (
                  <em>
                    Retrieved · signal: {clause.signal} · LIME attributions: {clause.drivers.join(', ')}
                  </em>
                )}
              </span>
            </div>
          );
        })}
      </div>

      <p className="cap">
        Toy keyword retriever on invented sample clauses, for illustration. The real pipeline retrieves
        with FAISS, adds a mixture of experts with FinBERT, and explains with SHAP and LIME.
      </p>
    </div>
  );
};
