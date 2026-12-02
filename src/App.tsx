import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { ActivePage, Header } from './components/Header';
import { StagesTourPage } from './components/StagesTourPage';
import { VideoSharePage } from './components/VideoSharePage';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#share') {
      return 'share';
    }
    return 'stages';
  });

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(window.location.hash === '#share' ? 'share' : 'stages');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: ActivePage) => {
    setActivePage(page);
    if (typeof window !== 'undefined') {
      window.location.hash = page === 'share' ? '#share' : '#stages';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    document.title =
      activePage === 'stages'
        ? 'مصنع جيزان للصناعات البلاستيكية — مراحل التصنيع السبع'
        : 'مصنع جيزان — تحميل ومشاركة الفيديو والكتالوجات';
  }, [activePage]);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header activePage={activePage} onNavigate={handleNavigate} />
      {activePage === 'stages' ? <StagesTourPage /> : <VideoSharePage />}
      <Footer />
    </div>
  );
}
