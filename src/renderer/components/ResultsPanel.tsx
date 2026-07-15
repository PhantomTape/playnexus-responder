import React from 'react';
import './ResultsPanel.css';

interface ResultsPanelProps {
  result: any;
  credentials: any[];
}

export const ResultsPanel: React.FC<ResultsPanelProps> = ({ result, credentials }) => {
  return (
    <div className="results-panel glass-panel">
      <div className="results-header">
        <h2 className="panel-title">Responder Results</h2>
        {result && (
          <div className="scan-info">
            <span className="info-item">
              <span className="info-label">Status:</span>
              <span className={`info-value ${result.status === 'running' ? 'running' : 'stopped'}`}>
                {result.status === 'running' ? 'Running' : 'Stopped'}
              </span>
            </span>
            <span className="info-item">
              <span className="info-label">Credentials:</span>
              <span className="info-value">{credentials.length}</span>
            </span>
          </div>
        )}
      </div>
      <div className="results-content">
        {credentials && credentials.length > 0 ? (
          <div className="credentials-list">
            {credentials.map((cred: any) => (
              <div key={cred.id} className="credential-card glass-card">
                <div className="credential-header">
                  <div className="credential-protocol">{cred.protocol}</div>
                  <div className="credential-ip">{cred.clientIp}</div>
                </div>
                <div className="credential-details">
                  <div className="detail-row">
                    <span className="detail-label">Username:</span>
                    <span className="detail-value">{cred.username}</span>
                  </div>
                  {cred.domain && (
                    <div className="detail-row">
                      <span className="detail-label">Domain:</span>
                      <span className="detail-value">{cred.domain}</span>
                    </div>
                  )}
                  {cred.hash && (
                    <div className="detail-row">
                      <span className="detail-label">Hash:</span>
                      <span className="detail-value hash-value">{cred.hash}</span>
                    </div>
                  )}
                  {cred.password && (
                    <div className="detail-row">
                      <span className="detail-label">Password:</span>
                      <span className="detail-value password-value">{cred.password}</span>
                    </div>
                  )}
                  <div className="detail-row">
                    <span className="detail-label">Time:</span>
                    <span className="detail-value">{new Date(cred.timestamp).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🎣</div>
            <h3>No Credentials Captured</h3>
            <p>Start Responder to capture LLMNR/NBT-NS credentials</p>
          </div>
        )}
      </div>
    </div>
  );
};
