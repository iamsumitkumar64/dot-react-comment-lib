'use client';

import { useCallback, useEffect, useState } from 'react';

export function useFeatureSubOption<T extends string>(
  slug: string,
  validOptions: readonly T[],
  defaultOption: T
): [T, (optionId: T) => void] {
  const [activeOption, setActiveOption] = useState<T>(defaultOption);

  useEffect(() => {
    const syncFromUrl = () => {
      const param = new URLSearchParams(window.location.search).get('option');
      if (param && (validOptions as readonly string[]).includes(param)) {
        setActiveOption(param as T);
      } else {
        setActiveOption(defaultOption);
      }
    };

    syncFromUrl();

    const handleOptionChange = (e: Event) => {
      const detail = (e as CustomEvent<{ slug: string; optionId: string }>).detail;
      if (
        detail?.slug === slug &&
        detail?.optionId &&
        (validOptions as readonly string[]).includes(detail.optionId)
      ) {
        setActiveOption(detail.optionId as T);
      }
    };

    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('drc-option-change', handleOptionChange);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('drc-option-change', handleOptionChange);
    };
  }, [slug, validOptions, defaultOption]);

  const selectOption = useCallback(
    (optionId: T) => {
      setActiveOption(optionId);
      const url = new URL(window.location.href);
      url.searchParams.set('option', optionId);
      window.history.replaceState(null, '', url.pathname + url.search + url.hash);
      window.dispatchEvent(
        new CustomEvent('drc-option-change', { detail: { slug, optionId } })
      );
    },
    [slug]
  );

  return [activeOption, selectOption];
}

