import { useState } from 'react';
import './App.css';

function App() {
  const [environment, setEnvironment] = useState('Staging');
  const [deployed, setDeployed] = useState(false);

  const handleDeploy = () => {
    setDeployed(true);
  };

  return (
    <main className="app-shell">
      <nav className="topbar" aria-label="Primary navigation">
        <span className="brand-mark">RC</span>
        <span className="brand-name">Release Console</span>
        <span className="nav-status"><span className="status-dot" /> Pipeline online</span>
      </nav>

      <section className="hero" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Delivery workspace / 04</p>
          <h1 id="page-title">Ship with a clear signal.</h1>
          <p className="intro">Promote a build, watch its health, and keep the next release moving.</p>
        </div>
        <div className="build-badge" aria-label="Current build status">
          <span className="build-label">CURRENT BUILD</span>
          <strong>release-214</strong>
          <span className="build-meta">Passed 3 checks · 8 min ago</span>
        </div>
      </section>

      <section className="console-grid" aria-label="Deployment controls">
        <article className="panel deploy-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Promote build</p>
              <h2>Ready when you are.</h2>
            </div>
            <span className="step-count">01 / 02</span>
          </div>
          <label htmlFor="environment">Target environment</label>
          <select id="environment" value={environment} onChange={(event) => setEnvironment(event.target.value)} data-testid="environment-select">
            <option>Staging</option>
            <option>Production</option>
          </select>
          <button type="button" onClick={handleDeploy} data-testid="deploy-button">Deploy to {environment}</button>
          <p className={`feedback ${deployed ? 'visible' : ''}`} role="status" data-testid="deploy-status">
            {deployed ? `Deploy request sent to ${environment}.` : 'Deployment is waiting for your approval.'}
          </p>
        </article>

        <article className="panel health-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">Live telemetry</p>
              <h2>Everything is steady.</h2>
            </div>
            <span className="health-icon">✓</span>
          </div>
          <div className="metric-row"><span>Uptime</span><strong>99.98%</strong></div>
          <div className="metric-row"><span>Response time</span><strong>184 ms</strong></div>
          <div className="metric-row"><span>Open incidents</span><strong>0</strong></div>
        </article>
      </section>

      <footer>Last sync <strong>just now</strong><span>·</span> Owner <strong>Platform team</strong></footer>
    </main>
  );
}

export default App;
