// ============================================================
// Item Detail Page
// Full item view with image, details, and contact buttons
// ============================================================

import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Tag, User, Phone, Mail, ExternalLink } from 'lucide-react';
import { isFirebaseConfigured, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';
import { demoItems, getCategoryIcon, getCategoryLabel } from '../utils/demoData';

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItem = async () => {
      if (isFirebaseConfigured()) {
        const docRef = doc(db, 'items', id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setItem({ id: docSnap.id, ...docSnap.data() });
        }
      } else {
        // Demo mode: search in demo items + localStorage items
        const localItems = JSON.parse(localStorage.getItem('demoItems') || '[]');
        const allItems = [...demoItems, ...localItems];
        const found = allItems.find(i => i.id === id);
        setItem(found || null);
      }
      setLoading(false);
    };

    fetchItem();
  }, [id]);

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const handleCall = () => {
    const contact = item?.contact || '';
    if (contact.includes('@')) {
      window.location.href = `mailto:${contact}`;
    } else {
      window.location.href = `tel:${contact}`;
    }
  };

  const handleEmail = () => {
    const contact = item?.contact || '';
    const email = contact.includes('@') ? contact : '';
    if (email) {
      window.location.href = `mailto:${email}?subject=Regarding your ${item.type} item: ${item.itemName}`;
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading item details...</p>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="page">
        <div className="page-header">
          <button className="back-button" onClick={() => navigate(-1)}>
            <ArrowLeft size={22} />
          </button>
          <h1>Item Not Found</h1>
        </div>
        <div className="empty-state">
          <span className="empty-icon">😕</span>
          <h3>Item not found</h3>
          <p>This item may have been removed or doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page item-detail-page">
      {/* Header */}
      <div className="page-header">
        <button className="back-button" onClick={() => navigate(-1)} id="detail-back-btn">
          <ArrowLeft size={22} />
        </button>
        <h1>Item Details</h1>
      </div>

      {/* Image */}
      <div className="detail-image-container">
        {item.imageUrl ? (
          <img src={item.imageUrl} alt={item.itemName} className="detail-image" />
        ) : (
          <div className="detail-image-placeholder">
            <span>{getCategoryIcon(item.category)}</span>
          </div>
        )}
        <span className={`detail-badge ${item.type}`}>
          {item.type === 'lost' ? '🔎 Lost' : '📦 Found'}
        </span>
      </div>

      {/* Info */}
      <div className="detail-content">
        <h2 className="detail-title">{item.itemName}</h2>

        <div className="detail-meta-grid">
          <div className="detail-meta-item">
            <Tag size={16} />
            <div>
              <span className="meta-label">Category</span>
              <span className="meta-value">{getCategoryLabel(item.category)}</span>
            </div>
          </div>

          <div className="detail-meta-item">
            <MapPin size={16} />
            <div>
              <span className="meta-label">Location</span>
              <span className="meta-value">{item.location}</span>
            </div>
          </div>

          <div className="detail-meta-item">
            <Calendar size={16} />
            <div>
              <span className="meta-label">{item.type === 'lost' ? 'Date Lost' : 'Date Found'}</span>
              <span className="meta-value">{formatDate(item.date)}</span>
            </div>
          </div>

          <div className="detail-meta-item">
            <User size={16} />
            <div>
              <span className="meta-label">Posted by</span>
              <span className="meta-value">{item.userName || 'Anonymous'}</span>
            </div>
          </div>
        </div>

        <div className="detail-description">
          <h3>Description</h3>
          <p>{item.description}</p>
        </div>

        {/* Contact Buttons */}
        <div className="detail-actions">
          <button
            className="btn btn-primary btn-full"
            onClick={handleCall}
            id="contact-call-btn"
          >
            <Phone size={18} />
            {item.contact?.includes('@') ? 'Send Email' : 'Call'}
          </button>

          {item.contact?.includes('@') && (
            <button
              className="btn btn-secondary btn-full"
              onClick={handleEmail}
              id="contact-email-btn"
            >
              <Mail size={18} />
              Send Email
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
