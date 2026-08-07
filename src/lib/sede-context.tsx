"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { sedes } from "@/lib/site-data";

type SedeContextValue = {
  activeId: (typeof sedes)[number]["id"];
  setActiveId: (id: (typeof sedes)[number]["id"]) => void;
};

const SedeContext = createContext<SedeContextValue | null>(null);

export function SedeProvider({ children }: { children: ReactNode }) {
  const [activeId, setActiveId] = useState<(typeof sedes)[number]["id"]>(sedes[0].id);
  return (
    <SedeContext.Provider value={{ activeId, setActiveId }}>{children}</SedeContext.Provider>
  );
}

export function useSede() {
  const ctx = useContext(SedeContext);
  if (!ctx) throw new Error("useSede debe usarse dentro de SedeProvider");
  return ctx;
}
