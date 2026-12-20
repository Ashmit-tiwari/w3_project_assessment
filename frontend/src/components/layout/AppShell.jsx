import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { ScrollProgressBar } from '../common/ScrollProgressBar';
import { DesktopTopNav } from '../navigation/DesktopTopNav';
import { MobileBottomNav } from '../navigation/MobileBottomNav';
import { DesktopLeftRail } from './DesktopLeftRail';
import { RightSidebar } from './RightSidebar';

export function AppShell({
  children,
  onCreateClick,
  loadedPostsCount = 0,
  recentAuthors = [],
  searchValue,
  onSearchChange,
  onSearchSubmit,
  showFab = true,
}) {
  const navigate = useNavigate();
  const { isAuthenticated, openAuthPrompt } = useAuth();

  const handleCreate = () => {
    if (!isAuthenticated) {
      openAuthPrompt('Log in to publish a post on 3W Social.');
      return;
    }
    if (onCreateClick) {
      onCreateClick();
    } else {
      navigate(`${ROUTES.home}?compose=true`);
    }
  };

  return (
    <div className="app-shell app-shell-column">
      <ScrollProgressBar />
      <DesktopTopNav
        onCreateClick={handleCreate}
        searchValue={searchValue}
        onSearchChange={onSearchChange}
        onSearchSubmit={onSearchSubmit}
      />
      <div className="app-container">
        <DesktopLeftRail />
        <main className="app-main">{children}</main>
        <RightSidebar loadedPostsCount={loadedPostsCount} recentAuthors={recentAuthors} />
      </div>
      <MobileBottomNav onCreateClick={handleCreate} showFab={showFab} />
    </div>
  );
}
