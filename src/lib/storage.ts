"use client";

import { useCallback, useEffect, useState } from "react";
import { getTest, TESTS, type TestId } from "@/content/tests";
import { isBetter } from "@/lib/scoring";
import { SITE } from "@/lib/site";

export interface Record {
  value: number;
  at: string;
}

export interface TestStore {
  best: number | null;
  history: Record[];
}

const empty: TestStore = { best: null, history: [] };

function key(id: TestId) {
  return `${SITE.storagePrefix}scores:${id}`;
}

export function readStore(id: TestId): TestStore {
  try {
    const raw = window.localStorage.getItem(key(id));
    if (!raw) return empty;
    const v = JSON.parse(raw) as TestStore;
    if (!v || !Array.isArray(v.history)) return empty;
    return { best: typeof v.best === "number" ? v.best : null, history: v.history.filter((r) => typeof r.value === "number").slice(-50) };
  } catch {
    return empty;
  }
}

function writeStore(id: TestId, s: TestStore) {
  try {
    window.localStorage.setItem(key(id), JSON.stringify(s));
  } catch {
    /* storage blocked: the score lasts for this visit only */
  }
}

/** Best score and history for one test, kept in this browser. `record` returns true on a new best. */
export function useScores(id: TestId) {
  const [store, setStore] = useState<TestStore>(empty);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read browser storage once after mount
    setStore(readStore(id));
  }, [id]);

  const record = useCallback(
    (value: number): boolean => {
      const cur = readStore(id);
      const better = getTest(id).better;
      const pb = isBetter(better, value, cur.best);
      const next: TestStore = { best: pb ? value : cur.best, history: [...cur.history, { value, at: new Date().toISOString() }].slice(-50) };
      writeStore(id, next);
      setStore(next);
      return pb;
    },
    [id],
  );

  return { ...store, record };
}

export function readAllBests(): Partial<{ [K in TestId]: number }> {
  const out: Partial<{ [K in TestId]: number }> = {};
  for (const t of TESTS) {
    const s = readStore(t.id);
    if (s.best !== null) out[t.id] = s.best;
  }
  return out;
}
