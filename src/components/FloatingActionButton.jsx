// ============================================================
// Floating Action Button Component
// FAB with expandable menu for reporting lost/found items
// ============================================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, X, SearchX, PackageSearch } from 'lucide-react';

const FloatingActionButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleAction = (path) => {
    setIsOpen(false);
    navigate(path);
  };

  return (
    <div className="fab-container">
      {/* Overlay */}
      {isOpen && (
        <div className="fab-overlay" onClick={() => setIsOpen(false)} />
      )}

      {/* Action menu */}
      {isOpen && (
        <div className="fab-menu">
          <button
            className="fab-menu-item lost"
            onClick={() => handleAction('/report/lost')}
            id="fab-report-lost"
          >
            <SearchX size={20} />
            <span>Report Lost Item</span>
          </button>
          <button
            className="fab-menu-item found"
            onClick={() => handleAction('/report/found')}
            id="fab-report-found"
          >
            <PackageSearch size={20} />
            <span>Report Found Item</span>
          </button>
        </div>
      )}

      {/* Main FAB button */}
      <button
        className={`fab-button ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        id="fab-main-btn"
      >
        {isOpen ? <X size={26} /> : <Plus size={26} />}
      </button>
    </div>
  );
};

export default FloatingActionButton;
