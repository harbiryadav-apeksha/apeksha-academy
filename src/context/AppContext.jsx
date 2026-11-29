import { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';
import { INITIAL_DATA, THEME_PRESETS } from '../data/defaultData';
import { db, auth } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import {
  doc,
  setDoc,
  collection,
  onSnapshot,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch
} from 'firebase/firestore';

const AppContext = createContext();

const STORAGE_KEY = 'apeksha_academy_state_v1';
const SETTINGS_SAVE_DELAY_MS = 700;
const LEAD_SUBMIT_TIMEOUT_MS = 15000;

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

// ---------- data helpers ---------- //

const toFeatureList = (features) => {
  if (Array.isArray(features)) return features.map(f => String(f).trim()).filter(Boolean);
  if (typeof features === 'string') return features.split(',').map(s => s.trim()).filter(Boolean);
  return [];
};

const normalizeCourse = (c) => ({ ...c, features: toFeatureList(c.features) });

// Default (seeded) items have no createdAt and keep their original order by id.
const byIdAsc = (a, b) => String(a.id).localeCompare(String(b.id), undefined, { numeric: true });

// Courses: defaults first, newly added ones after them
const sortCourses = (list) =>
  [...list].sort((a, b) => (a.createdAt || '').localeCompare(b.createdAt || '') || byIdAsc(a, b));

// Faculty: director (featured) first, then in the order they were added
const sortFaculty = (list) =>
  [...list].sort((a, b) => (Number(Boolean(b.featured)) - Number(Boolean(a.featured))) ||
    (a.createdAt || '').localeCompare(b.createdAt || '') || byIdAsc(a, b));

// Banners and leads: newest first, defaults last
const sortNewestFirst = (list) =>
  [...list].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '') || byIdAsc(a, b));

const withoutId = ({ id, ...rest }) => rest;

const loadInitialState = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...INITIAL_DATA,
        ...parsed,
        siteConfig: { ...INITIAL_DATA.siteConfig, ...parsed.siteConfig },
        theme: { ...INITIAL_DATA.theme, ...(parsed.theme || {}) },
        courses: Array.isArray(parsed.courses) ? parsed.courses.map(normalizeCourse) : INITIAL_DATA.courses,
        banners: Array.isArray(parsed.banners) ? parsed.banners : INITIAL_DATA.banners,
        faculty: Array.isArray(parsed.faculty) ? parsed.faculty : INITIAL_DATA.faculty,
        // Leads are private and always come from the cloud for the logged-in teacher
        leads: []
      };
    }
  } catch (e) {
    console.error('Failed to load saved state:', e);
  }
  return INITIAL_DATA;
};

const reportCloudError = (action, err) => {
  console.error(`Firebase ${action} error:`, err);
  const reason = err?.code === 'permission-denied'
    ? 'Permission denied. Check that firestore.rules are published in Firebase and that your login email is listed in isAdmin().'
    : (err?.message || 'Unknown error');
  window.alert(`Could not save (${action}). ${reason}`);
};

export function AppProvider({ children }) {
  const [data, setData] = useState(loadInitialState);

  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState(false);
  // 'all' = brand-new database, 'faculty' = older database created before the faculty section existed
  const [needsSeed, setNeedsSeed] = useState(null);

  const dataRef = useRef(data);
  const settingsTimer = useRef(null);
  // What the settings document says about which collections were already set up
  const seedState = useRef({ known: false, exists: false, facultySeeded: false });
  const pendingEmpty = useRef({ banners: false, courses: false, faculty: false });

  useEffect(() => {
    dataRef.current = data;
  }, [data]);

  // ---------------- Auth ---------------- //
  useEffect(() => {
    if (!auth) return;
    const unsubAuth = onAuthStateChanged(auth, (user) => {
      setIsAdminLoggedIn(Boolean(user));
      setCurrentUser(user || null);
    });
    return () => unsubAuth();
  }, []);

  // ---------------- Settings sync (debounced) ---------------- //
  // Typing in the admin panel changes settings on every keystroke. Writes are batched
  // so Firestore gets one write per pause instead of one per letter.
  const flushSettings = useCallback(() => {
    if (settingsTimer.current) {
      clearTimeout(settingsTimer.current);
      settingsTimer.current = null;
    }
    if (!db) return;
    const { theme, siteConfig } = dataRef.current;
    setDoc(doc(db, 'settings', 'global'), {
      theme,
      siteConfig,
      updatedAt: new Date().toISOString()
    }, { merge: true }).catch(err => reportCloudError('settings', err));
  }, []);

  const scheduleSettingsSave = useCallback(() => {
    if (settingsTimer.current) clearTimeout(settingsTimer.current);
    settingsTimer.current = setTimeout(flushSettings, SETTINGS_SAVE_DELAY_MS);
  }, [flushSettings]);

  // Make sure a pending edit is not lost when the tab is closed
  useEffect(() => {
    const onHide = () => settingsTimer.current && flushSettings();
    window.addEventListener('pagehide', onHide);
    return () => window.removeEventListener('pagehide', onHide);
  }, [flushSettings]);

  // ---------------- Public real-time data ---------------- //
  useEffect(() => {
    if (!db) return;

    const isSetUp = (key) => {
      const s = seedState.current;
      return s.known && (key === 'faculty' ? s.facultySeeded : s.exists);
    };

    const applyEmpty = (key) => {
      // Only trust an empty collection once we know it was set up before,
      // otherwise first-time visitors would see a blank section.
      if (isSetUp(key)) {
        setData(prev => ({ ...prev, [key]: [] }));
        pendingEmpty.current[key] = false;
      } else {
        pendingEmpty.current[key] = true;
      }
    };

    const unsubSettings = onSnapshot(doc(db, 'settings', 'global'), (docSnap) => {
      if (!docSnap.metadata.fromCache) setIsFirebaseConnected(true);

      const exists = docSnap.exists();
      const facultySeeded = exists && docSnap.data().facultySeeded === true;
      seedState.current = { known: true, exists, facultySeeded };
      setNeedsSeed(!exists ? 'all' : (!facultySeeded ? 'faculty' : null));
      if (!exists) return;

      ['banners', 'courses', 'faculty'].forEach(key => {
        if (pendingEmpty.current[key]) applyEmpty(key);
      });

      // Ignore echoes of our own writes and anything that arrives while the teacher is still typing
      if (docSnap.metadata.hasPendingWrites || settingsTimer.current) return;

      const cloud = docSnap.data();
      setData(prev => ({
        ...prev,
        theme: cloud.theme ? { ...INITIAL_DATA.theme, ...cloud.theme } : prev.theme,
        siteConfig: cloud.siteConfig ? { ...INITIAL_DATA.siteConfig, ...cloud.siteConfig } : prev.siteConfig
      }));
    }, (err) => console.warn('Firestore settings listener:', err.message));

    const unsubBanners = onSnapshot(collection(db, 'banners'), (snap) => {
      if (snap.empty) return applyEmpty('banners');
      pendingEmpty.current.banners = false;
      const banners = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      setData(prev => ({ ...prev, banners: sortNewestFirst(banners) }));
    }, (err) => console.warn('Firestore banners listener:', err.message));

    const unsubCourses = onSnapshot(collection(db, 'courses'), (snap) => {
      if (snap.empty) return applyEmpty('courses');
      pendingEmpty.current.courses = false;
      const courses = snap.docs.map(d => normalizeCourse({ ...d.data(), id: d.id }));
      setData(prev => ({ ...prev, courses: sortCourses(courses) }));
    }, (err) => console.warn('Firestore courses listener:', err.message));

    const unsubFaculty = onSnapshot(collection(db, 'faculty'), (snap) => {
      if (snap.empty) return applyEmpty('faculty');
      pendingEmpty.current.faculty = false;
      const faculty = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      setData(prev => ({ ...prev, faculty: sortFaculty(faculty) }));
    }, (err) => console.warn('Firestore faculty listener:', err.message));

    return () => {
      unsubSettings();
      unsubBanners();
      unsubCourses();
      unsubFaculty();
    };
  }, []);

  // ---------------- First-time database setup ---------------- //
  // Runs once, only for the logged-in teacher, with fixed document ids so it can never create duplicates.
  // Older databases only get the faculty placeholders added; their settings, banners and courses stay as they are.
  useEffect(() => {
    if (!db || !needsSeed || !isAdminLoggedIn) return;
    const batch = writeBatch(db);
    const settingsRef = doc(db, 'settings', 'global');
    if (needsSeed === 'all') {
      batch.set(settingsRef, {
        theme: INITIAL_DATA.theme,
        siteConfig: INITIAL_DATA.siteConfig,
        seededAt: new Date().toISOString(),
        facultySeeded: true
      });
      INITIAL_DATA.banners.forEach(b => batch.set(doc(db, 'banners', b.id), withoutId(b)));
      INITIAL_DATA.courses.forEach(c => batch.set(doc(db, 'courses', c.id), withoutId(c)));
    } else {
      batch.set(settingsRef, { facultySeeded: true }, { merge: true });
    }
    INITIAL_DATA.faculty.forEach(f => batch.set(doc(db, 'faculty', f.id), withoutId(f)));
    // Usually fails only when firestore.rules were not published for this Firebase project,
    // so tell the teacher instead of failing silently.
    batch.commit().catch(err => reportCloudError('first-time database setup', err));
  }, [needsSeed, isAdminLoggedIn]);

  // ---------------- Private leads (teacher only) ---------------- //
  useEffect(() => {
    if (!db || !isAdminLoggedIn) {
      setData(prev => (prev.leads.length ? { ...prev, leads: [] } : prev));
      return;
    }
    const unsubLeads = onSnapshot(collection(db, 'leads'), (snap) => {
      const leads = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      setData(prev => ({ ...prev, leads: sortNewestFirst(leads) }));
    }, (err) => console.warn('Firestore leads listener:', err.message));
    return () => unsubLeads();
  }, [isAdminLoggedIn]);

  // ---------------- Theme CSS variables + local cache ---------------- //
  useEffect(() => {
    const root = document.documentElement;
    const t = data.theme;

    // Only the values used by CSS classes (brand-primary, brand-primary-light, focus ring, font).
    // Secondary colours are applied inline from the theme object.
    root.style.setProperty('--color-primary', t.primary);
    root.style.setProperty('--color-primary-light', t.primaryLight || '#EFF6FF');
    if (t.font) root.style.setProperty('--font-family', `'${t.font}'`);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && t.primary) meta.setAttribute('content', t.primary);
  }, [data.theme]);

  useEffect(() => {
    if (data.siteConfig.schoolName) {
      document.title = `${data.siteConfig.schoolName} | Play School & 1st to 12th Coaching`;
    }
  }, [data.siteConfig.schoolName]);

  useEffect(() => {
    try {
      // Leads contain parents' phone numbers, so they are never cached on the device
      const { leads, ...cacheable } = data;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cacheable));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [data]);

  // ---------------- Theme & settings actions ---------------- //

  const setThemePreset = (presetId) => {
    const found = THEME_PRESETS.find(p => p.id === presetId);
    if (!found) return;
    setData(prev => ({ ...prev, theme: found }));
    scheduleSettingsSave();
  };

  const setCustomColors = ({ primary, secondary, font }) => {
    const valid = (c) => (c && HEX_COLOR.test(c) ? c : undefined);
    setData(prev => {
      const p = valid(primary) || prev.theme.primary;
      const s = valid(secondary) || prev.theme.secondary;
      return {
        ...prev,
        theme: {
          id: 'custom',
          primary: p,
          primaryLight: p + '1A',
          secondary: s,
          secondaryLight: s + '1A',
          font: font || prev.theme.font || 'Plus Jakarta Sans'
        }
      };
    });
    scheduleSettingsSave();
  };

  const updateSiteConfig = (updates) => {
    setData(prev => ({ ...prev, siteConfig: { ...prev.siteConfig, ...updates } }));
    scheduleSettingsSave();
  };

  const updateLogo = (logoUrl) => updateSiteConfig({ logoUrl });

  const resetToDefaults = () => {
    if (window.confirm('Reset website theme colors to the original default palette? (Courses, banners and parent enquiries are not touched.)')) {
      setData(prev => ({ ...prev, theme: INITIAL_DATA.theme }));
      scheduleSettingsSave();
    }
  };

  // ---------------- Banner actions ---------------- //
  // With Firestore connected, the real-time listener updates the UI (including instantly for local writes),
  // so actions only write to the cloud. Local-only fallbacks keep the site usable without Firebase.

  const addBanner = async (newBanner) => {
    const bannerData = { ...withoutId(newBanner), active: true, createdAt: new Date().toISOString() };
    if (!db) {
      setData(prev => ({ ...prev, banners: [{ ...bannerData, id: 'banner-' + Date.now() }, ...prev.banners] }));
      return true;
    }
    try {
      await addDoc(collection(db, 'banners'), bannerData);
      return true;
    } catch (e) {
      reportCloudError('banner', e);
      return false;
    }
  };

  const updateBanner = async (id, updatedFields) => {
    const payload = withoutId(updatedFields);
    setData(prev => ({ ...prev, banners: prev.banners.map(b => b.id === id ? { ...b, ...payload } : b) }));
    if (!db || !id) return true;
    try {
      await updateDoc(doc(db, 'banners', id), payload);
      return true;
    } catch (e) {
      reportCloudError('banner update', e);
      return false;
    }
  };

  const deleteBanner = async (id) => {
    setData(prev => ({ ...prev, banners: prev.banners.filter(b => b.id !== id) }));
    if (!db || !id) return;
    try {
      await deleteDoc(doc(db, 'banners', id));
    } catch (e) {
      reportCloudError('banner delete', e);
    }
  };

  // ---------------- Course actions ---------------- //

  const addCourse = async (newCourse) => {
    const courseData = {
      ...withoutId(newCourse),
      active: true,
      features: toFeatureList(newCourse.features),
      createdAt: new Date().toISOString()
    };
    if (!db) {
      setData(prev => ({ ...prev, courses: [...prev.courses, { ...courseData, id: 'c-' + Date.now() }] }));
      return true;
    }
    try {
      await addDoc(collection(db, 'courses'), courseData);
      return true;
    } catch (e) {
      reportCloudError('course', e);
      return false;
    }
  };

  const updateCourse = async (id, updatedFields) => {
    const payload = withoutId(updatedFields);
    if ('features' in payload) payload.features = toFeatureList(payload.features);

    setData(prev => ({ ...prev, courses: prev.courses.map(c => c.id === id ? { ...c, ...payload } : c) }));
    if (!db || !id) return true;
    try {
      await updateDoc(doc(db, 'courses', id), payload);
      return true;
    } catch (e) {
      reportCloudError('course update', e);
      return false;
    }
  };

  const deleteCourse = async (id) => {
    setData(prev => ({ ...prev, courses: prev.courses.filter(c => c.id !== id) }));
    if (!db || !id) return;
    try {
      await deleteDoc(doc(db, 'courses', id));
    } catch (e) {
      reportCloudError('course delete', e);
    }
  };

  // ---------------- Director & teacher actions ---------------- //

  const addFaculty = async (member) => {
    const memberData = { ...withoutId(member), active: true, createdAt: new Date().toISOString() };
    if (!db) {
      setData(prev => ({ ...prev, faculty: sortFaculty([...prev.faculty, { ...memberData, id: 'fac-' + Date.now() }]) }));
      return true;
    }
    try {
      await addDoc(collection(db, 'faculty'), memberData);
      return true;
    } catch (e) {
      reportCloudError('teacher profile', e);
      return false;
    }
  };

  const updateFaculty = async (id, updatedFields) => {
    const payload = withoutId(updatedFields);
    setData(prev => ({ ...prev, faculty: sortFaculty(prev.faculty.map(f => f.id === id ? { ...f, ...payload } : f)) }));
    if (!db || !id) return true;
    try {
      await updateDoc(doc(db, 'faculty', id), payload);
      return true;
    } catch (e) {
      reportCloudError('teacher profile update', e);
      return false;
    }
  };

  const deleteFaculty = async (id) => {
    setData(prev => ({ ...prev, faculty: prev.faculty.filter(f => f.id !== id) }));
    if (!db || !id) return;
    try {
      await deleteDoc(doc(db, 'faculty', id));
    } catch (e) {
      reportCloudError('teacher profile delete', e);
    }
  };

  // ---------------- Lead actions ---------------- //

  // Public: called by the admission form. Throws on failure so the form can tell the parent.
  const addLead = async (lead) => {
    const now = new Date();
    const leadData = {
      parentName: lead.parentName,
      childName: lead.childName || '',
      phone: lead.phone,
      grade: lead.grade,
      message: lead.message || '',
      date: now.toISOString().split('T')[0],
      status: 'New',
      createdAt: now.toISOString()
    };

    if (!db) {
      const local = { ...leadData, id: 'lead-' + Date.now() };
      setData(prev => ({ ...prev, leads: [local, ...prev.leads] }));
      return local;
    }

    let timer;
    const timeout = new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error('Network timeout while sending enquiry')), LEAD_SUBMIT_TIMEOUT_MS);
    });
    try {
      const ref = await Promise.race([addDoc(collection(db, 'leads'), leadData), timeout]);
      return { ...leadData, id: ref.id };
    } finally {
      clearTimeout(timer);
    }
  };

  const deleteLead = async (id) => {
    setData(prev => ({ ...prev, leads: prev.leads.filter(l => l.id !== id) }));
    if (!db || !id) return;
    try {
      await deleteDoc(doc(db, 'leads', id));
    } catch (e) {
      reportCloudError('enquiry delete', e);
    }
  };

  const updateLeadStatus = async (id, status) => {
    setData(prev => ({ ...prev, leads: prev.leads.map(l => l.id === id ? { ...l, status } : l) }));
    if (!db || !id) return;
    try {
      await updateDoc(doc(db, 'leads', id), { status });
    } catch (e) {
      reportCloudError('enquiry status', e);
    }
  };

  const logoutAdmin = async () => {
    try {
      if (settingsTimer.current) flushSettings();
      if (auth) await signOut(auth);
      setIsAdminLoggedIn(false);
      setCurrentUser(null);
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const exportData = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apeksha-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AppContext.Provider value={{
      siteConfig: data.siteConfig,
      theme: data.theme,
      banners: data.banners,
      courses: data.courses,
      facilities: data.facilities,
      faculty: data.faculty || [],
      leads: data.leads,
      isFirebaseConnected,
      isAdminLoggedIn,
      currentUser,
      logoutAdmin,
      isAdminModalOpen,
      setIsAdminModalOpen,
      setThemePreset,
      setCustomColors,
      updateSiteConfig,
      updateLogo,
      addBanner,
      updateBanner,
      deleteBanner,
      addCourse,
      updateCourse,
      deleteCourse,
      addFaculty,
      updateFaculty,
      deleteFaculty,
      addLead,
      deleteLead,
      updateLeadStatus,
      resetToDefaults,
      exportData
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
