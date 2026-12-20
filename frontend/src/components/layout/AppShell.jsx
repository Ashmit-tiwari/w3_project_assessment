import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { ScrollProgressBar } from '../common/ScrollProgressBar';
import { DesktopTopNav } from '../navigation/DesktopTopNav';
import { MobileBottomNav } from '../navigation/MobileBottomNav';
import { DesktopLeftRail } from './DesktopLeftRail';

export function AppShell({
  children,
  onCreateClick,
  rightPanel = null,
  searchValue,
  onSearchChange,
  onSearchSubmit,
}) {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthPrompt } = useAuth();

  const handleCreate = () => {
    if (!isAuthenticated) {
      openAuthPrompt('Log in to publish a post on 3W Socials.');
      return;
    }
    if (onCreateClick) {
      onCreateClick();
    } else {
      navigate(`${ROUTES.home}?compose=true`);
    }
  };

  const hasRight = Boolean(rightPanel);

  return (
    <div className="app-shell">
      <ScrollProgressBar />
      <DesktopTopNav
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        onSearchSubmit={onSearchSubmit}
      />
      <div className={`app-grid ${hasRight ? 'app-grid--with-right' : 'app-grid--no-right'}`}>
        <DesktopLeftRail onCreateClick={handleCreate} />
        <main className="app-main">{children}</main>
        {hasRight ? rightPanel : null}
      </div>
      {/* Redundant floating + button removed: bottom nav already provides Create */}
      <MobileBottomNav onCreateClick={handleCreate} showFab={false} />
    </div>
  );
}
