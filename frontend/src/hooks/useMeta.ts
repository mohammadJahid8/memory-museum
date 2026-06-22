import { useEffect, useState } from 'react';
import { metaApi } from '../api/posts';
import type { Meta } from '../types';

const EMPTY: Meta = { categories: [], moods: [], statuses: [], maxExtraImages: 5 };

let cache: Meta | null = null;

// cached for the page lifetime so every dropdown shares one source of truth
export function useMeta(): Meta {
  const [meta, setMeta] = useState<Meta>(cache ?? EMPTY);

  useEffect(() => {
    if (cache) return;
    metaApi.get().then((data) => {
      cache = data;
      setMeta(data);
    }).catch(() => undefined);
  }, []);

  return meta;
}
