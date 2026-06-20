// ============================================================
// Bottom Navigation Bar Component
// Mobile-style bottom navigation with Home, Add, Profile tabs
// ============================================================

import { useLocation, useNavigate } from 'react-router-dom';
import { Home, PlusCircle, User } from 'lucide-react';

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/report', icon: PlusCircle, label: 'Add Item' },
    { path: '/profile', icon: User, label: 'Profile' }
  ];

  return (
    <nav className="bottom-nav">
      {tabs.map(({ path, icon: Icon, label }) => {
        const isActive = path === '/'
          ? location.pathname === '/'
          : location.pathname.startsWith(path);

        return (
          <button
            key={path}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            onClick={() => navigate(path)}
            id={`nav-${label.toLowerCase().replace(' ', '-')}`}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
            <span>{label}</span>
          </button>
        );
      })}
    </nav>
  );
};

export default BottomNav;
