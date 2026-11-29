import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { useApp } from './context/AppContext';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import BannerSlider from './components/BannerSlider';
import DualWingTabs from './components/DualWingTabs';
import PlaySchoolSection from './components/PlaySchoolSection';
import AcademySection from './components/AcademySection';
import FacultySection from './components/FacultySection';
import FacilitiesSection from './components/FacilitiesSection';
import AdmissionForm from './components/AdmissionForm';
import Footer from './components/Footer';
import { buildWhatsAppLink } from './utils/links';
import { MessageCircle, ArrowUp } from 'lucide-react';

// The admin panel is only needed by teachers, so parents never download its code.
const AdminModal = lazy(() => import('./components/admin/AdminModal'));

export default function App() {
  const { siteConfig, isAdminModalOpen } = useApp();
  const [activeTab, setActiveTab] = useState('all');
  const [enquiryCourse, setEnquiryCourse] = useState(null);
  const [pendingScroll, setPendingScroll] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Single place that handles "go to section X". If the section is hidden by the
  // wing filter, the filter is relaxed first and the scroll happens after React renders it.
  const navigateTo = useCallback((sectionId, tab) => {
    if (tab) {
      setActiveTab(tab);
    } else if (
      (sectionId === 'playschool' && activeTab === 'academy') ||
      (sectionId === 'academy' && activeTab === 'playschool')
    ) {
      setActiveTab('all');
    }
    setPendingScroll({ id: sectionId, at: Date.now() });
  }, [activeTab]);

  useEffect(() => {
    if (!pendingScroll) return;
    if (pendingScroll.id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById(pendingScroll.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [pendingScroll]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSelectCourseForEnquiry = (courseTitle) => {
    // `at` makes repeated clicks on the same course still update the form
    setEnquiryCourse({ title: courseTitle, at: Date.now() });
    navigateTo('admission-form');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-amber-200 selection:text-slate-900">

      <AnnouncementBar />

      <Navbar navigateTo={navigateTo} setActiveTab={setActiveTab} />

      <main id="top" className="flex-1">
        <BannerSlider navigateTo={navigateTo} />

        <DualWingTabs activeTab={activeTab} navigateTo={navigateTo} />

        {(activeTab === 'all' || activeTab === 'playschool') && (
          <PlaySchoolSection onSelectCourseForEnquiry={handleSelectCourseForEnquiry} />
        )}

        {(activeTab === 'all' || activeTab === 'academy') && (
          <AcademySection onSelectCourseForEnquiry={handleSelectCourseForEnquiry} />
        )}

        <FacultySection />

        <FacilitiesSection navigateTo={navigateTo} />

        <AdmissionForm enquiryCourse={enquiryCourse} />
      </main>

      <Footer navigateTo={navigateTo} />

      {isAdminModalOpen && (
        <Suspense fallback={null}>
          <AdminModal />
        </Suspense>
      )}

      {/* Floating quick actions */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`p-3 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white shadow-lg backdrop-blur-sm transition-all duration-300 ${
            showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          }`}
          title="Back to Top"
          aria-label="Back to top"
          tabIndex={showScrollTop ? 0 : -1}
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        <a
          href={buildWhatsAppLink(siteConfig.whatsapp, 'Hello Apeksha Academy, I have an admission inquiry.')}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
          title="Chat on WhatsApp"
          aria-label="Chat with teacher on WhatsApp"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs font-bold hidden sm:inline">Chat with Teacher</span>
        </a>
      </div>

    </div>
  );
}
