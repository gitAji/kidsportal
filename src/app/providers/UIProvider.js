"use client";
import React, { createContext, useState, useContext } from 'react';
import { MotionConfig } from 'framer-motion';

const UIContext = createContext();

export const useUI = () => useContext(UIContext);

export const UIProvider = ({ children }) => {
  const [panelState, setPanelState] = useState({
    howItWorks: false,
  });

  const openPanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: true }));
  const closePanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: false }));
  const togglePanel = (panel) => setPanelState(prev => ({ ...prev, [panel]: !prev[panel] }));

  const value = {
    panelState,
    openPanel,
    closePanel,
    togglePanel,
  };

  return <UIContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </UIContext.Provider>;
};
