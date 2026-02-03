'use client';

import { useEffect, useState } from 'react';

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('tracking-consent');
    if (!stored) {
      setVisible(true);
    }
  }, []);

  if (!visible) {
    return null;
  }

  const accept = () => {
    localStorage.setItem('tracking-consent', 'granted');
    setVisible(false);
  };

  const decline = () => {
    localStorage.setItem('tracking-consent', 'denied');
    setVisible(false);
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 rounded-2xl border border-slate-200 bg-white p-4 shadow-lg md:left-auto md:right-6 md:max-w-sm">
      <p className="text-sm font-semibold">We respect your privacy</p>
      <p className="mt-1 text-xs text-slate-500">
        Enable analytics to improve your shopping experience. You can update this anytime.
      </p>
      <div className="mt-3 flex gap-2">
        <button onClick={decline} className="flex-1 rounded-full border border-slate-200 py-2 text-xs">
          Decline
        </button>
        <button onClick={accept} className="flex-1 rounded-full bg-brand-600 py-2 text-xs text-white">
          Accept
        </button>
      </div>
    </div>
  );
}
