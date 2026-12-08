"use client";

import React, { createContext, useContext, useState } from "react";

interface ColorwayContextType {
  activeColorway: string;
  setActiveColorway: (colorway: string) => void;
}

const ColorwayContext = createContext<ColorwayContextType | undefined>(undefined);

export function ColorwayProvider({ children }: { children: React.ReactNode }) {
  const [activeColorway, setActiveColorway] = useState<string>("default");

  return (
    <ColorwayContext.Provider value={{ activeColorway, setActiveColorway }}>
      {children}
    </ColorwayContext.Provider>
  );
}

export function useColorway() {
  const context = useContext(ColorwayContext);
  if (!context) {
    throw new Error("useColorway must be used within a ColorwayProvider");
  }
  return context;
}
