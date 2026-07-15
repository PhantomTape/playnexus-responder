import React, { useState } from 'react';
import './ScanPanel.css';

interface ScanPanelProps {
  onPoisonStart: (options: any) => void;
  onPoisonStop: () => void;
  isRunning: boolean;
}

export const ScanPanel: React.FC<ScanPanelProps> = ({ onPoisonStart, onPoisonStop, isRunning }) => {
  const [interfaceName, setInterfaceName] = useState('Ethernet');
  const [analyze, setAnalyze] = useState(false);
  const [basic, setBasic] = useState(false);
  const [wpad, setWpad] = useState(false);
  const [verbose, setVerbose] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRunning) {
      onPoisonStop();
    } else {
      onPoisonStart({
        interface: interfaceName || undefined,
        analyze,
        basic,
        wpad,
        verbose
      });
    }
  };

  return (
    <div className="scan-panel glass-panel">
      <h2 className="panel-title">Responder Configuration</h2>
      <form onSubmit={handleSubmit} className="scan-form">
        <div className="form-group">
          <label className="form-label">Network Interface</label>
          <input type="text" value={interfaceName} onChange={(e) => setInterfaceName(e.target.value)} placeholder="Ethernet" className="glass-input neon-input" disabled={isRunning} />
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={analyze} onChange={(e) => setAnalyze(e.target.checked)} disabled={isRunning} className="neon-checkbox" />
            <span>Analyze Mode</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={basic} onChange={(e) => setBasic(e.target.checked)} disabled={isRunning} className="neon-checkbox" />
            <span>Basic Authentication</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={wpad} onChange={(e) => setWpad(e.target.checked)} disabled={isRunning} className="neon-checkbox" />
            <span>WPAD</span>
          </label>
        </div>
        <div className="form-group checkbox-group">
          <label className="checkbox-label">
            <input type="checkbox" checked={verbose} onChange={(e) => setVerbose(e.target.checked)} disabled={isRunning} className="neon-checkbox" />
            <span>Verbose</span>
          </label>
        </div>
        <button type="submit" className={`scan-button neon-button ${isRunning ? 'pulsing' : ''}`}>
          {isRunning ? 'Stop Responder' : 'Start Responder'}
        </button>
      </form>
    </div>
  );
};
