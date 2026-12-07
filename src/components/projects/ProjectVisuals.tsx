import React from 'react';
import {
  AEGISTRACE_CAPABILITIES,
  DOCUMENTPRO_BENCHMARKS,
  SUGARSYNC_BENCHMARKS,
  SUGARSYNC_FEATURES,
} from '../../data/portfolioData';

interface VisualProps {
  variant?: 'world' | 'plain';
}

export const SugarSyncVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">Model evaluation results</div>
        <div className="vis-table-wrap">
          <table className="vis-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Task</th>
                <th>MAE / Acc</th>
                <th>RMSE</th>
                <th>R² / AUC</th>
              </tr>
            </thead>
            <tbody>
              {SUGARSYNC_BENCHMARKS.map((row) => (
                <tr key={`${row.model}-${row.task}`}>
                  <td>
                    <b>{row.model}</b>
                  </td>
                  <td>{row.task}</td>
                  <td>{row.mae !== '—' ? row.mae : row.r2}</td>
                  <td>{row.rmse}</td>
                  <td className="hi">{row.auc !== '—' ? `AUC ${row.auc}` : row.r2}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="vis-block">
        <div className="vis-heading">40 engineered PPG features (3s windows · SQI ≥ 0.6 gate)</div>
        <div className="vis-bars">
          {SUGARSYNC_FEATURES.map((f) => (
            <div className="vis-bar-item" key={f.domain}>
              <div className="vis-bar-label">
                <span>{f.domain}</span>
                <b>{f.count}</b>
              </div>
              <div className="vis-bar-track">
                <div className="vis-bar-fill" style={{ width: `${(f.count / 12) * 100}%` }} />
              </div>
              <small>{f.examples}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="vis-spec-grid">
        <div>
          <span>Hardware front end</span>
          <b>660nm Red + 940nm NIR · LM358 + Arduino Uno (~₹985)</b>
        </div>
        <div>
          <span>Dataset &amp; validation</span>
          <b>1,100 → 2,484 samples · 70/15/15 subject-disjoint split</b>
        </div>
        <div>
          <span>XAI top consensus</span>
          <b>SHAP: Q25, Mean, AC, RMSSD · LRP: SQI, Pulse Width, AC/DC</b>
        </div>
      </div>
    </div>
  );
};

export const FinDocVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  const stages = [
    { step: '01', name: 'Ingestion', detail: 'Financial filings & clauses' },
    { step: '02', name: 'FAISS Retrieval', detail: 'Source-grounded chunks' },
    { step: '03', name: 'MoE + FinBERT', detail: 'Credit & compliance risk' },
    { step: '04', name: 'SHAP + LIME', detail: 'Clause-level attribution' },
    { step: '05', name: 'React UI', detail: '~80% faster review' },
  ];

  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">End-to-end RAG &amp; XAI pipeline</div>
        <div className="vis-pipeline">
          {stages.map((s) => (
            <div className="vis-step" key={s.step}>
              <span className="step-num">{s.step}</span>
              <b>{s.name}</b>
              <small>{s.detail}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="vis-block">
        <div className="vis-heading">Held-out performance &amp; analyst impact</div>
        <div className="vis-bars">
          <div className="vis-bar-item">
            <div className="vis-bar-label">
              <span>Risk Classification F1 (MoE + FinBERT)</span>
              <b>0.92+</b>
            </div>
            <div className="vis-bar-track">
              <div className="vis-bar-fill" style={{ width: '92%' }} />
            </div>
          </div>
          <div className="vis-bar-item">
            <div className="vis-bar-label">
              <span>Analyst Review Time Saved</span>
              <b>~80%</b>
            </div>
            <div className="vis-bar-track">
              <div className="vis-bar-fill mint" style={{ width: '80%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const InvertibleCipherVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">Normalizing-flow cipher profile</div>
        <div className="vis-table-wrap">
          <table className="vis-table">
            <thead>
              <tr>
                <th>Property</th>
                <th>Design &amp; Evaluation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <b>Reversibility</b>
                </td>
                <td>Bijective key-conditioned normalizing flows (x ↔ z)</td>
              </tr>
              <tr>
                <td>
                  <b>Compute</b>
                </td>
                <td className="hi">30% lower compute vs deeper flow baselines</td>
              </tr>
              <tr>
                <td>
                  <b>Avalanche &amp; Security</b>
                </td>
                <td>Controlled randomness; evaluated vs gradient-based adversarial attacks</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export const MessengerVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  const flow = [
    { step: '01', name: 'Colour Encode', detail: 'Payload mapping' },
    { step: '02', name: 'TenSEAL FHE', detail: 'No decryption at rest' },
    { step: '03', name: 'Image Shuffle', detail: 'Side-channel defense' },
    { step: '04', name: 'TTL Expiry', detail: 'Auto-destruction' },
  ];

  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">Homomorphic ephemeral lifecycle</div>
        <div className="vis-pipeline">
          {flow.map((s) => (
            <div className="vis-step" key={s.step}>
              <span className="step-num">{s.step}</span>
              <b>{s.name}</b>
              <small>{s.detail}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AegisTraceVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">Zero-trust control plane architecture</div>
        <div className="vis-table-wrap">
          <table className="vis-table">
            <thead>
              <tr>
                <th>Layer</th>
                <th>Mechanism</th>
                <th>Verification &amp; Guarantee</th>
              </tr>
            </thead>
            <tbody>
              {AEGISTRACE_CAPABILITIES.map((row) => (
                <tr key={row.layer}>
                  <td>
                    <b>{row.layer}</b>
                  </td>
                  <td>{row.mechanism}</td>
                  <td className="hi">{row.guarantee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="vis-spec-grid">
        <div>
          <span>Semantic router</span>
          <b>CACHE_HIT · FAST_EXTRACTIVE · DEEP_SYNTHESIS (P50/P95 + USD saved)</b>
        </div>
        <div>
          <span>CI eval harness</span>
          <b>Recall@4 · MRR@4 · Avg Faithfulness · PII Leak Count = 0</b>
        </div>
      </div>
    </div>
  );
};

export const DocumentProVisuals: React.FC<VisualProps> = ({ variant = 'world' }) => {
  const agents = [
    { step: '01', name: 'Analyzer', detail: 'Structure & chunks' },
    { step: '02', name: 'RiskDetector', detail: 'Clause risk flags' },
    { step: '03', name: 'FactChecker', detail: '5-layer verification' },
    { step: '04', name: 'Compliance', detail: 'GDPR/HIPAA/SOC 2' },
    { step: '05', name: 'Explain', detail: 'Attribution trace' },
    { step: '06', name: 'Report', detail: 'Streaming synthesis' },
  ];

  return (
    <div className={`proj-vis ${variant}`}>
      <div className="vis-block">
        <div className="vis-heading">6-agent self-healing pipeline (55% Dense + 45% BM25 + MMR λ=0.75)</div>
        <div className="vis-pipeline">
          {agents.map((a) => (
            <div className="vis-step" key={a.step}>
              <span className="step-num">{a.step}</span>
              <b>{a.name}</b>
              <small>{a.detail}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="vis-block">
        <div className="vis-heading">Benchmark comparison vs baselines</div>
        <div className="vis-table-wrap">
          <table className="vis-table">
            <thead>
              <tr>
                <th>System</th>
                <th>F1</th>
                <th>Precision / Recall</th>
                <th>Hallucination</th>
                <th>Avg Latency</th>
              </tr>
            </thead>
            <tbody>
              {DOCUMENTPRO_BENCHMARKS.map((row) => (
                <tr key={row.system}>
                  <td>
                    <b>{row.system}</b>
                  </td>
                  <td className="hi">{row.f1}</td>
                  <td>
                    {row.precision} / {row.recall}
                  </td>
                  <td className="hi">{row.hallucination}</td>
                  <td>{row.latency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
