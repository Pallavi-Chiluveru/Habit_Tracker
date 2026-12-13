import { Leaf, Palette, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../hooks/useApp.js';
import Button from './Button.jsx';

const DEFAULT_NAV_ITEMS = [
  { label: 'Design System', to: '/design-system', icon: Palette, end: true },
];

function Sidebar({ items = DEFAULT_NAV_ITEMS, isOpen = false, onClose, footer }) {
  const { appName } = useApp();

  return (
    <>
      <div
        className={`hf-sidebar-backdrop ${isOpen ? 'hf-sidebar-backdrop--open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`hf-sidebar ${isOpen ? 'hf-sidebar--open' : ''}`} aria-label="Sidebar navigation">
        <div className="hf-sidebar__header">
          <Link to="/" className="hf-sidebar__brand" onClick={onClose}>
            <span className="hf-sidebar__brand-mark" aria-hidden="true">
              <Leaf size={18} />
            </span>
            <span>{appName}</span>
          </Link>
          {onClose && (
            <Button
              variant="ghost"
              icon={X}
              className="hf-sidebar__close"
              aria-label="Close navigation menu"
              onClick={onClose}
            />
          )}
        </div>

        <nav className="hf-sidebar__nav">
          <span className="hf-sidebar__section-label">Workspace</span>
          {items.map((item) => {
            const Icon = item.icon;
            if (item.disabled) {
              return (
                <div
                  key={item.label}
                  className="hf-sidebar__link hf-sidebar__link--disabled"
                  aria-disabled="true"
                >
                  <span className="hf-sidebar__link-main">
                    {Icon && <Icon size={17} aria-hidden="true" />}
                    <span>{item.label}</span>
                  </span>
                  {item.badge && <span className="hf-sidebar__badge">{item.badge}</span>}
                </div>
              );
            }

            return (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                onClick={onClose}
                className={({ isActive }) =>
                  `hf-sidebar__link ${isActive ? 'hf-sidebar__link--active' : ''}`
                }
              >
                <span className="hf-sidebar__link-main">
                  {Icon && <Icon size={17} aria-hidden="true" />}
                  <span>{item.label}</span>
                </span>
                {item.badge && <span className="hf-sidebar__badge">{item.badge}</span>}
              </NavLink>
            );
          })}
        </nav>

        <div className="hf-sidebar__footer">
          {footer || <span>Personal Life Management</span>}
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
