import { Menu } from 'lucide-react';
import Button from './Button.jsx';

function Navbar({ title = 'HabitFlow', subtitle, actions, onMenuClick }) {
  return (
    <header className="hf-navbar">
      <div className="hf-navbar__inner">
        <div className="hf-navbar__left">
          {onMenuClick && (
            <Button
              variant="ghost"
              icon={Menu}
              className="hf-navbar__menu-btn"
              aria-label="Open navigation menu"
              onClick={onMenuClick}
            />
          )}
          <div>
            <div className="hf-navbar__title">{title}</div>
            {subtitle && <div className="hf-navbar__subtitle">{subtitle}</div>}
          </div>
        </div>
        {actions && <div className="hf-navbar__actions">{actions}</div>}
      </div>
    </header>
  );
}

export default Navbar;
