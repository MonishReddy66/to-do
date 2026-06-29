import React from 'react';
import { ClipboardList } from 'lucide-react';
import './EmptyState.css';

const EmptyState = ({ message = "No tasks found" }) => {
  return (
    <div className="empty-state">
      <div className="empty-icon-container">
        <ClipboardList size={48} className="empty-icon" />
      </div>
      <h3 className="empty-title">{message}</h3>
      <p className="empty-desc">Try adjusting your filters or add a new task.</p>
    </div>
  );
};

export default EmptyState;
