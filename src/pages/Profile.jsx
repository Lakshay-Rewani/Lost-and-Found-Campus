// ============================================================
// Profile Page
// User info, posted items, and logout
// ============================================================

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { isFirebaseConfigured, db } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { demoItems } from '../utils/demoData';
import ItemCard from '../components/ItemCard';
import { LogOut, Mail, Phone, User, Package, Moon, Sun } from 'lucide-react';

const Profile = () => {
  const { currentUser, userProfile, logout, isDemoMode } = useAuth();
  const navigate = useNavigate();
  const [userItems, setUserItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(
    document.documentElement.getAttribute('data-theme') === 'dark'
  );

  // Fetch user's posted items
  useEffect(() => {
    const fetchUserItems = async () => {
      if (isFirebaseConfigured() && currentUser) {
        const q = query(
          collection(db, 'items'),
          where('userId', '==', currentUser.uid)
        );
        const snapshot = await getDocs(q);
        setUserItems(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } else {
        // Demo mode: filter demo items by demo user
        const localItems = JSON.parse(localStorage.getItem('demoItems') || '[]');
        const allItems = [...demoItems, ...localItems];
        const myItems = allItems.filter(i => i.userId === 'demo-user-001' || i.userId === 'demo-user');
        setUserItems(myItems);
      }
      setLoading(false);
    };

    fetchUserItems();
  }, [currentUser]);

  // Toggle dark mode
  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    document.documentElement.setAttribute('data-theme', newMode ? 'dark' : 'light');
    localStorage.setItem('theme', newMode ? 'dark' : 'light');
  };

  // Handle logout
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="page profile-page">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          <User size={36} />
        </div>
        <h1>{userProfile?.name || 'Demo User'}</h1>
        <p className="profile-role">Campus Member</p>
      </div>

      {/* Profile Info Card */}
      <div className="profile-card">
        <div className="profile-info-item">
          <Mail size={18} />
          <div>
            <span className="info-label">Email</span>
            <span className="info-value">{userProfile?.email || 'demo@campus.edu'}</span>
          </div>
        </div>
        <div className="profile-info-item">
          <Phone size={18} />
          <div>
            <span className="info-label">Phone</span>
            <span className="info-value">{userProfile?.phone || 'Not provided'}</span>
          </div>
        </div>
        <div className="profile-info-item">
          <Package size={18} />
          <div>
            <span className="info-label">Items Posted</span>
            <span className="info-value">{userItems.length} items</span>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="profile-section">
        <h2>Settings</h2>
        <div className="profile-card">
          <button className="profile-setting-item" onClick={toggleDarkMode} id="toggle-dark-mode">
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>
            <div className={`toggle-switch ${darkMode ? 'on' : ''}`}>
              <div className="toggle-knob" />
            </div>
          </button>
        </div>
      </div>

      {/* User's Items */}
      <div className="profile-section">
        <h2>My Posts</h2>
        {loading ? (
          <div className="loading-state">
            <div className="loading-spinner" />
          </div>
        ) : userItems.length > 0 ? (
          <div className="items-grid">
            {userItems.map(item => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="empty-state small">
            <p>You haven't posted any items yet</p>
          </div>
        )}
      </div>

      {/* Logout */}
      <button
        className="btn btn-danger btn-full"
        onClick={handleLogout}
        id="logout-btn"
      >
        <LogOut size={18} />
        Log Out
      </button>
    </div>
  );
};

export default Profile;
