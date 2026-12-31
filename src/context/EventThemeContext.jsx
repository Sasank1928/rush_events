import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EVENT_THEMES, THEME_MAP } from '../data/eventThemes';

const EventThemeContext = createContext(null);

export function EventThemeProvider({ children }) {
  const navigate = useNavigate();
  const [activeThemeId, setActiveThemeId] = useState('weddings');
  const [bookingPrefill, setBookingPrefill] = useState({
    category: 'Weddings and Engagements',
    subcategory: 'Wedding',
    note: '',
    nonce: 0,
  });

  const activeTheme = useMemo(
    () => THEME_MAP[activeThemeId] || EVENT_THEMES[0],
    [activeThemeId]
  );

  // Sync subtle global CSS custom properties so accents across sections gently echo the active theme
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--event-accent', activeTheme.palette.accentStrong);
    root.style.setProperty('--event-accent-soft', activeTheme.palette.accent);
    root.style.setProperty('--event-glow', activeTheme.palette.glow);
    root.setAttribute('data-event-theme', activeTheme.id);
  }, [activeTheme]);

  const selectTheme = (themeId) => {
    if (THEME_MAP[themeId]) {
      setActiveThemeId(themeId);
    }
  };

  const openBookingFor = ({ category, subcategory = '', note = '', themeId = null } = {}) => {
    if (themeId && THEME_MAP[themeId]) {
      setActiveThemeId(themeId);
    }
    const targetTheme = themeId && THEME_MAP[themeId] ? THEME_MAP[themeId] : null;
    const resolvedCategory = category || targetTheme?.bookingCategory || activeTheme.bookingCategory;
    const resolvedSubcategory =
      subcategory ||
      (targetTheme ? targetTheme.bookingSubcategories[0] : activeTheme.bookingSubcategories[0]);

    setBookingPrefill({
      category: resolvedCategory,
      subcategory: resolvedSubcategory,
      note,
      nonce: Date.now(),
    });

    navigate('/booking');
  };

  const value = useMemo(
    () => ({
      themes: EVENT_THEMES,
      activeTheme,
      activeThemeId,
      selectTheme,
      bookingPrefill,
      openBookingFor,
    }),
    [activeTheme, activeThemeId, bookingPrefill]
  );

  return <EventThemeContext.Provider value={value}>{children}</EventThemeContext.Provider>;
}

export function useEventTheme() {
  const ctx = useContext(EventThemeContext);
  if (!ctx) {
    throw new Error('useEventTheme must be used within EventThemeProvider');
  }
  return ctx;
}
