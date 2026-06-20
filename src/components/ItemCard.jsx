// ============================================================
// Item Card Component
// Displays an item preview in the dashboard grid
// ============================================================

import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar } from 'lucide-react';
import { getCategoryIcon } from '../utils/demoData';

const ItemCard = ({ item }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/item/${item.id}`);
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="item-card" onClick={handleClick} id={`item-card-${item.id}`}>
      {/* Image or placeholder */}
      <div className="item-card-image">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.itemName} />
        ) : (
          <div className="item-card-placeholder">
            <span className="item-card-emoji">{getCategoryIcon(item.category)}</span>
          </div>
        )}
        <span className={`item-card-badge ${item.type}`}>
          {item.type === 'lost' ? 'Lost' : 'Found'}
        </span>
      </div>

      {/* Item info */}
      <div className="item-card-body">
        <h3 className="item-card-title">{item.itemName}</h3>
        <div className="item-card-meta">
          <span className="item-card-location">
            <MapPin size={13} />
            {item.location}
          </span>
          <span className="item-card-date">
            <Calendar size={13} />
            {formatDate(item.date)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
