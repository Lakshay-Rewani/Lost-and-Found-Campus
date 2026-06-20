// ============================================================
// Layout Component
// App shell with content area and bottom navigation
// ============================================================

import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <main className="main-content">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};

export default Layout;
