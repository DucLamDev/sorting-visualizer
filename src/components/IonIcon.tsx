'use client';

import { useEffect, useRef } from 'react';

let loaded = false;

export function useIonicons() {
  useEffect(() => {
    if (loaded || typeof window === 'undefined') return;
    loaded = true;
    const mod = document.createElement('script');
    mod.type = 'module';
    mod.src = 'https://unpkg.com/ionicons@7.4.0/dist/ionicons/ionicons.esm.js';
    document.head.appendChild(mod);
    const nomod = document.createElement('script');
    nomod.noModule = true;
    nomod.src = 'https://unpkg.com/ionicons@7.4.0/dist/ionicons/ionicons.js';
    document.head.appendChild(nomod);
  }, []);
}

interface IonIconProps {
  name: string;
  className?: string;
}

export default function IonIcon({ name, className = '' }: IonIconProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = `<ion-icon name="${name}"></ion-icon>`;
    }
  }, [name]);

  return <span ref={ref} className={`inline-flex items-center justify-center ${className}`} style={{ fontSize: 'inherit', lineHeight: 0 }} />;
}
