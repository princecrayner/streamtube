"use client";
import { createContext, useContext, useEffect, useState } from "react";

type Store = { list: string[]; ready: boolean; toggle: (id: string) => void; query: string; setQuery: (q: string) => void };
const Ctx = createContext<Store | null>(null);
const KEY = "watchlist";

export function Providers({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = () => {
      try {
        const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]");
        setList(Array.isArray(saved) ? saved : []);
      } catch { setList([]); }
      setReady(true);
    };
    load();
    window.addEventListener("storage", load); // sync between tabs
    return () => window.removeEventListener("storage", load);
  }, []);

  const toggle = (id: string) => {
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    setList(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  };

  return <Ctx.Provider value={{ list, ready, toggle, query, setQuery }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const store = useContext(Ctx);
  if (!store) throw new Error("useStore must be used inside Providers");
  return store;
}
