import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../config/constants';
import { useAuth } from '../../providers/AuthContext';
import { ScrollProgressBar } from '../common/ScrollProgressBar';
import { DesktopSidebar } from '../navigation/DesktopSidebar';
import { MobileBottomNav } from '../navigation/MobileBottomNav';
import { RightSidebar } from './RightSidebar';

export function AppShell({ children, onCreateClick, loadedPostsCount = 0, showFab = true }) {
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
    <div className="app-shell">
      <ScrollProgressBar />
      <div className="app-container">
        <DesktopSidebar onCreateClick={handleCreate} />
        <main className="app-main">{children}</main>
        <RightSidebar loadedPostsCount={loadedPostsCount} />
      </div>
      <MobileBottomNav onCreateClick={handleCreate} showFab={showFab} />
    </div>
  );
}
