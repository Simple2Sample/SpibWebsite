'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Applies ?dark / ?light query-string theme override. Runs client-side only to
// avoid SSR/client attribute mismatches on <html>.
export default function ThemeManager() {
  const pathname = usePathname();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let mode = params.get('theme');
    if (mode !== 'dark' && mode !== 'light') {
      mode = params.has('dark') ? 'dark' : params.has('light') ? 'light' : null;
    }
    if (!mode) {
      // Fall back to the theme stored for this tab session
      const stored = sessionStorage.getItem('theme');
      if (stored === 'dark' || stored === 'light') mode = stored;
    }
    if (mode) {
      document.documentElement.setAttribute('data-theme', mode);
      document.documentElement.style.colorScheme = mode;
    } else {
      document.documentElement.removeAttribute('data-theme');
      document.documentElement.style.colorScheme = '';
    }
  }, [pathname]);

  // Keep the theme across client-side navigation using sessionStorage
  // (cleared automatically when the tab is closed, so revisits follow the OS).
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const theme = params.get('theme');
    if (theme === 'dark' || theme === 'light') {
      sessionStorage.setItem('theme', theme);
    } else if (params.has('dark')) {
      sessionStorage.setItem('theme', 'dark');
    } else if (params.has('light')) {
      sessionStorage.setItem('theme', 'light');
    }
  }, [pathname]);

  return null;
}