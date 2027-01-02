import { Compass, GraduationCap, Settings, Sparkles } from 'lucide-react';

export type AppTab = 'review' | 'puzzles' | 'learn' | 'settings';

export function BottomNav({
  activeTab,
  hasActiveReview,
  onSelectTab
}: {
  activeTab: AppTab;
  hasActiveReview: boolean;
  onSelectTab: (tab: AppTab) => void;
}) {
  const activeIdx =
    activeTab === 'review' ? 0 : activeTab === 'puzzles' ? 1 : activeTab === 'learn' ? 2 : 3;

  return (
    <nav className="floating-nav-dock" aria-label="Primary Navigation">
      <div
        className="floating-nav-pill"
        role="tablist"
        aria-label="App Sections"
        style={{
          ['--active-idx' as string]: activeIdx,
          ['--tab-count' as string]: 4
        }}
      >
        <span className="floating-nav-slider" aria-hidden="true" />

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'review'}
          className={`floating-nav-btn ${activeTab === 'review' ? 'active' : ''}`}
          onClick={() => onSelectTab('review')}
        >
          <span className="floating-nav-icon">
            <Sparkles size={18} />
            {hasActiveReview && activeTab !== 'review' && <span className="nav-dot-indicator" />}
          </span>
          <span className="floating-nav-label">Review</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'puzzles'}
          className={`floating-nav-btn ${activeTab === 'puzzles' ? 'active' : ''}`}
          onClick={() => onSelectTab('puzzles')}
        >
          <span className="floating-nav-icon">
            <Compass size={18} />
          </span>
          <span className="floating-nav-label">Puzzles</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'learn'}
          className={`floating-nav-btn ${activeTab === 'learn' ? 'active' : ''}`}
          onClick={() => onSelectTab('learn')}
        >
          <span className="floating-nav-icon">
            <GraduationCap size={18} />
          </span>
          <span className="floating-nav-label">Learn</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'settings'}
          className={`floating-nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => onSelectTab('settings')}
        >
          <span className="floating-nav-icon">
            <Settings size={18} />
          </span>
          <span className="floating-nav-label">Settings</span>
        </button>
      </div>
    </nav>
  );
}
