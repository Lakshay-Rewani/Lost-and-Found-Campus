// ============================================================
// Dashboard Page
// Main screen with Lost/Found tabs, search, and item grid
// ============================================================

import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { isFirebaseConfigured, db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';
import { demoItems } from '../utils/demoData';
import ItemCard from '../components/ItemCard';
import SearchBar from '../components/SearchBar';
import FloatingActionButton from '../components/FloatingActionButton';
import { PackageOpen, SearchX } from 'lucide-react';

const Dashboard = () => {
  const { userProfile } = useAuth();
  const [items, setItems] = useState([]);
  const [activeTab, setActiveTab] = useState('lost');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch items from Firestore or use demo data
  useEffect(() => {
    if (isFirebaseConfigured()) {
      const q = query(collection(db, 'items'), orderBy('createdAt', 'desc'));
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const fetchedItems = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setItems(fetchedItems);
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Demo mode: merge default items with locally stored items
      const localItems = JSON.parse(localStorage.getItem('demoItems') || '[]');
      const all = [...demoItems, ...localItems].sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      setItems(all);
      setLoading(false);
    }
  }, []);

  // Filter items based on tab, search, and category
  const filteredItems = items.filter(item => {
    // Tab filter
    if (item.type !== activeTab) return false;

    // Search filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchesName = item.itemName.toLowerCase().includes(q);
      const matchesLocation = item.location.toLowerCase().includes(q);
      const matchesDesc = item.description?.toLowerCase().includes(q);
      if (!matchesName && !matchesLocation && !matchesDesc) return false;
    }

    // Category filter
    if (categoryFilter && item.category !== categoryFilter) return false;

    return true;
  });

  return (
    <div className="page dashboard-page">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-greeting">
          <h1>Lost & Found</h1>
          <p>Hello, {userProfile?.name?.split(' ')[0] || 'there'} 👋</p>
        </div>
      </div>

      {/* Search */}
      <SearchBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categoryFilter={categoryFilter}
        onCategoryChange={setCategoryFilter}
      />

      {/* Tabs */}
      <div className="tabs">
        <button
          className={`tab ${activeTab === 'lost' ? 'active lost' : ''}`}
          onClick={() => setActiveTab('lost')}
          id="tab-lost"
        >
          <SearchX size={16} />
          Lost Items
          <span className="tab-count">
            {items.filter(i => i.type === 'lost').length}
          </span>
        </button>
        <button
          className={`tab ${activeTab === 'found' ? 'active found' : ''}`}
          onClick={() => setActiveTab('found')}
          id="tab-found"
        >
          <PackageOpen size={16} />
          Found Items
          <span className="tab-count">
            {items.filter(i => i.type === 'found').length}
          </span>
        </button>
      </div>

      {/* Items Grid */}
      {loading ? (
        <div className="loading-state">
          <div className="loading-spinner" />
          <p>Loading items...</p>
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="items-grid">
          {filteredItems.map(item => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span className="empty-icon">
            {activeTab === 'lost' ? '🔎' : '📦'}
          </span>
          <h3>No {activeTab} items</h3>
          <p>
            {searchQuery || categoryFilter
              ? 'Try adjusting your search or filters'
              : `No ${activeTab} items have been reported yet`
            }
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  );
};

export default Dashboard;
