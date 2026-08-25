import React, { useState } from 'react';

const ToolCard = ({ tool, onUpdate }) => {
  const [actionError, setActionError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleBorrowReturn = async () => {
    setActionError('');
    setIsLoading(true);
    try {
      const response = await fetch(`/api/tools/${tool.id}`, { method: 'PATCH' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Action failed');
      onUpdate(data);
    } catch (error) {
      setActionError(error.message || 'Action failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`tool-card ${!tool.isAvailable ? 'borrowed' : ''}`}>
      <div className="tool-header">
        <span className="tool-icon">🔧</span>
        <div>
          <h3>{tool.name}</h3>
          <span className={`status-badge ${tool.isAvailable ? 'available' : 'unavailable'}`}>
            {tool.isAvailable ? '✅ Available' : '🔴 Borrowed'}
          </span>
        </div>
      </div>
      <p>{tool.description}</p>
      <div className="tool-actions">
        <button onClick={handleBorrowReturn} disabled={isLoading} className={tool.isAvailable ? 'borrow-btn' : 'return-btn'}>
          {isLoading ? 'Updating...' : tool.isAvailable ? 'Borrow' : 'Return'}
        </button>
      </div>
      {actionError && <div className="borrow-error">⚠️ {actionError}</div>}
    </div>
  );
};
export default ToolCard;
