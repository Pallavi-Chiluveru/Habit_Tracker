import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar, Sidebar, StatusBadge } from '../components/index.js';
import { useApp } from '../hooks/useApp.js';

function MainLayout() {
  const { appName, tagline } = useApp();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="hf-shell">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="hf-shell__body">
        <Navbar
          title={appName}
          subtitle={tagline}
          onMenuClick={() => setSidebarOpen(true)}
          actions={<StatusBadge variant="ok" label="Design System" />}
        />

        <main className="hf-shell__main">
          <Outlet />
        </main>

        <footer className="hf-shell__footer">
          {appName} &mdash; {tagline}
        </footer>
      </div>
    </div>
  );
}

export default MainLayout;
